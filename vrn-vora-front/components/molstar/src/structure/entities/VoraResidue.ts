import type { StateBuilder } from 'molstar/lib/mol-state'
import type { VoraMolstar } from '../../VoraMolstar'
import type { Component, Representation, Residue } from '../../types'
import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'
import { inResidue } from '../query'
import {
  type ElementIndex,
  StructureElement,
} from 'molstar/lib/mol-model/structure'
import type { VoraModel } from './VoraModel'
import type { StructureRepresentationRegistry } from 'molstar/lib/mol-repr/structure/registry'
import { StateTransforms } from 'molstar/lib/mol-plugin-state/transforms'
import type { VoraChain } from './VoraChain'
import { OrderedSet } from 'molstar/lib/mol-data/int'

type RepresentationKey =
  | StructureRepresentationRegistry.BuiltIn
  | 'vora-atom-reprs'
  | `vora-label-${'element' | 'residue' | 'chain'}`

abstract class VoraResidue {
  readonly residue: Residue
  readonly component?: Component

  readonly selection = {
    state: 'none' as 'none' | 'partial' | 'all',
    elements: new Set<ElementIndex>(),
  }

  readonly representations = new Map<RepresentationKey, Representation>()

  protected readonly vm: VoraMolstar
  readonly model: VoraModel
  readonly chain: VoraChain<VoraResidue>
  protected readonly initialized: Promise<this>

  constructor(
    vm: VoraMolstar,
    model: VoraModel,
    chain: VoraChain<VoraResidue>,
    residue: Residue,
  ) {
    this.vm = vm
    this.model = model
    this.chain = chain
    this.residue = residue
    this.initialized = this.#initialize(
      chain.component ?? chain.entity.component,
    )
  }

  async #initialize(chainComponent: Component) {
    if (!this.vm.managers.structure.createResidueComponents) {
      return this
    }

    const query = inResidue(this.residue)
    const component =
      await this.vm.plugin.builders.structure.tryCreateComponentFromSelection(
        chainComponent,
        query,
        query.label,
        undefined, // params
      )

    if (component == null) return this

    this.vm.plugin.state.data.updateCellState(component.ref, {
      isCollapsed: true,
    })
    ;(this as { component?: Component }).component = component

    return this
  }

  get visible(): boolean {
    if (this.component != null) return !this.component.cell?.state.isHidden

    if (this.chain.component?.cell?.state.isHidden) return false
    if (this.chain.entity.component.cell?.state.isHidden) return false

    return !this.vm.managers.structure.isResidueHidden({
      structureRef: this.model.structure.ref,
      chainId: this.residue.chain,
      authSeqId: this.residue.authSeqId,
    })
  }

  get exportName() {
    return `${this.chain.exportName}_${this.residue.labelCompId}_${this.residue.authSeqId}`
  }

  get elementCount() {
    return this.residue.elements.length
  }

  toLoci(remapToStructure = this.model.structure.data) {
    const sourceStructure =
      this.chain.component?.data ?? this.chain.entity.component.data
    if (sourceStructure == null || remapToStructure == null) return undefined

    const elementIndexSet = new Set(this.residue.elements)
    const elements = sourceStructure.units.flatMap((unit) => {
      const indices: number[] = []
      for (let i = 0; i < unit.elements.length; i++) {
        const element = unit.elements[i]!
        if (!elementIndexSet.has(element)) continue
        indices.push(i)
      }
      if (indices.length === 0) return []

      return [
        {
          unit,
          indices: OrderedSet.ofSortedArray(indices as any),
        },
      ]
    })

    const loci = StructureElement.Loci(sourceStructure, elements as any)
    if (sourceStructure === remapToStructure) return loci
    return StructureElement.Loci.remap(loci, remapToStructure)
  }

  toStructure() {
    const loci = this.toLoci()
    if (loci == null || StructureElement.Loci.isEmpty(loci)) return undefined
    return StructureElement.Loci.toStructure(loci)
  }

  setSubtreeVisibility(visible: boolean) {
    if (this.component != null) {
      this.vm.cmd.setSubtreeVisibility(this.component, visible)
      return
    }

    const key = {
      structureRef: this.model.structure.ref,
      chainId: this.residue.chain,
      authSeqId: this.residue.authSeqId,
    }
    const isProteinOrNucleic =
      this.chain.entity.type === 'protein' ||
      this.chain.entity.type === 'nucleic'
    if (visible) {
      this.vm.managers.structure.removeChainHiddenResidues([key])
      if (isProteinOrNucleic) {
        this.vm.managers.structure.removeProteinNucleicTreeHiddenResidues([key])
        this.vm.managers.structure.removeProteinNucleicHiddenResidues([key])
      }
    } else {
      this.vm.managers.structure.addChainHiddenResidues([key])
      if (isProteinOrNucleic) {
        this.vm.managers.structure.addProteinNucleicTreeHiddenResidues([key])
        this.vm.managers.structure.addProteinNucleicHiddenResidues([key])
      }
    }
  }
  toggleVisibility() {
    this.setSubtreeVisibility(!this.visible)
  }

  toggleCollapsed() {
    if (this.component == null) return
    this.vm.cmd.toggleCollapsed(this.component)
  }

  _refreshSelection(indices: Set<ElementIndex>) {
    const es = new Set(this.residue.elements)
    const idxs = indices.intersection(es)

    this.selection.elements = idxs
    this.selection.state =
      idxs.size === 0 ? 'none' : idxs.size === es.size ? 'all' : 'partial'
  }

  offRepr(reprType: RepresentationKey) {
    const repr = this.representations.get(reprType)
    if (repr) {
      // doesn't delete, just hide
      this.vm.plugin.state.data.updateCellState(repr.ref, {
        isHidden: true,
      })
    }
  }

  buildRepr(
    builder: StateBuilder.Root,
    props: StructureRepresentationBuiltInProps,
    retainIsHidden = false,
  ) {
    if (this.component == null) return

    const key: RepresentationKey = (() => {
      switch (props.type) {
        // AtomReprKeys
        case 'line':
        case 'ball-and-stick':
        case 'spacefill':
          // case 'stick': stick is implemented with ball-and-stick
          return 'vora-atom-reprs'

        case 'label':
          type TypeParams =
            StructureRepresentationRegistry.BuiltInParams<'label'>

          const level = (props.typeParams as TypeParams)?.level ?? 'residue'
          return `vora-label-${level}`
        default:
          return props.type! as StructureRepresentationRegistry.BuiltIn
      }
    })()

    const repr =
      this.vm.plugin.builders.structure.representation.buildRepresentation(
        builder,
        this.component,
        props,
        // tag is optional, BUT
        // if tag exists, molstar use applyOrUpdateTagged method to update exists repr
        // useful for vora specific repr group control
        // and retaining theme (color or transparency) when change repr
        { tag: key, initialState: { isHidden: false } },
      )

    if (!retainIsHidden)
      this.vm.plugin.state.data.updateCellState(repr.ref, { isHidden: false })

    this.representations.set(key, repr)
  }

  buildLabelRepr(builder: StateBuilder.Root, level: 'element' | 'residue') {
    let reprProps: StructureRepresentationBuiltInProps
    switch (level) {
      case 'element':
        reprProps = ReprProps.LabelElement
        break
      case 'residue':
        reprProps = ReprProps.LabelResidue
        break
    }

    return this.buildRepr(builder, reprProps)
  }

  buildLineRepr(builder: StateBuilder.Root) {
    return this.buildRepr(builder, ReprProps.Line)
  }
  buildStickRepr(
    builder: StateBuilder.Root,
    thickness: 'very-thin' | 'thin' | 'medium' | 'thick' | 'very-thick',
  ) {
    let reprProps: StructureRepresentationBuiltInProps
    switch (thickness) {
      case 'very-thin':
        reprProps = ReprProps.StickVeryThin
        break
      case 'thin':
        reprProps = ReprProps.StickThin
        break
      case 'medium':
        reprProps = ReprProps.StickMedium
        break
      case 'thick':
        reprProps = ReprProps.StickThick
        break
      case 'very-thick':
        reprProps = ReprProps.StickVeryThick
        break
    }
    return this.buildRepr(builder, reprProps)
  }
  buildBallAndStickRepr(builder: StateBuilder.Root) {
    return this.buildRepr(builder, ReprProps.BallAndStick)
  }
  buildCPKRepr(builder: StateBuilder.Root) {
    return this.buildRepr(builder, ReprProps.CPK)
  }
  buildDefaultRepr(builder: StateBuilder.Root) {
    return this.buildRepr(builder, this.defaultReprProps)
  }

  hideNonPolarHydrogens(builder: StateBuilder.Root) {
    for (const [, repr] of this.representations
      .entries()
      .filter(([key]) => key === 'vora-atom-reprs')) {
      builder
        .to(repr.cell!)
        .update(
          StateTransforms.Representation.StructureRepresentation3D,
          (old) => {
            old.type.params.ignoreHydrogens = true
            old.type.params.ignoreHydrogensVariant = 'non-polar'
          },
        )
    }
  }

  showAllHydrogens(builder: StateBuilder.Root) {
    for (const [, repr] of this.representations
      .entries()
      .filter(([key]) => key === 'vora-atom-reprs')) {
      builder
        .to(repr.cell!)
        .update(
          StateTransforms.Representation.StructureRepresentation3D,
          (old) => {
            old.type.params.ignoreHydrogens = false
            old.type.params.ignoreHydrogensVariant = 'all'
          },
        )
    }
  }

  protected abstract get tag(): string
  protected abstract get defaultReprProps(): StructureRepresentationBuiltInProps
}

const ReprProps: Record<
  | 'LabelElement'
  | 'LabelResidue'
  | 'Line'
  | 'StickVeryThin'
  | 'StickThin'
  | 'StickMedium'
  | 'StickThick'
  | 'StickVeryThick'
  | 'BallAndStick'
  | 'CPK',
  StructureRepresentationBuiltInProps
> = {
  LabelElement: {
    type: 'label',
    typeParams: {
      level: 'element',
      // borderWidth: 0.2,
      // borderColor: Color.fromHexStyle('#000000'),
    },
    // color: 'uniform',
    // colorParams: {
    //   value: Color.fromHexStyle('#00ff00'),
    // },
  },

  LabelResidue: {
    type: 'label',
    typeParams: {
      level: 'residue',
      // borderWidth: 0.2,
      // borderColor: Color.fromHexStyle('#000000'),
    },
    // color: 'uniform',
    // colorParams: {
    //   value: Color.fromHexStyle('#00ff00'),
    // },
  },

  Line: {
    type: 'line',

    // src/mol-theme/color/element-symbol.ts
    // export const ElementSymbolColorThemeParams
    color: 'element-symbol',
    colorParams: {
      carbonColor: {
        name: 'uniform',
        params: {
          value: 0xaaaaaa,
        },
      },
    },
  },

  StickVeryThin: {
    type: 'ball-and-stick',
    size: 'uniform',
    sizeParams: {},
    typeParams: {
      ignoreHydrogens: false,
      ignoreHydrogensVariant: 'all',
      ignoreLight: false,
      quality: 'highest', // TODO: use RenderingQuality type
      sizeAspectRatio: 1,
      // default value is 0.15
      sizeFactor: 0.1,
    },

    // src/mol-theme/color/element-symbol.ts
    // export const ElementSymbolColorThemeParams
    color: 'element-symbol',
    colorParams: {
      carbonColor: {
        name: 'uniform',
        params: {
          value: 0xaaaaaa,
        },
      },
    },
  },
  StickThin: {
    type: 'ball-and-stick',
    size: 'uniform',
    sizeParams: {},
    typeParams: {
      ignoreHydrogens: false,
      ignoreHydrogensVariant: 'all',
      ignoreLight: false,
      quality: 'highest', // TODO: use RenderingQuality type
      sizeAspectRatio: 1,
      // default value is 0.15
      sizeFactor: 0.15,
    },

    // src/mol-theme/color/element-symbol.ts
    // export const ElementSymbolColorThemeParams
    color: 'element-symbol',
    colorParams: {
      carbonColor: {
        name: 'uniform',
        params: {
          value: 0xaaaaaa,
        },
      },
    },
  },
  StickMedium: {
    type: 'ball-and-stick',
    size: 'uniform',
    sizeParams: {},
    typeParams: {
      ignoreHydrogens: false,
      ignoreHydrogensVariant: 'all',
      ignoreLight: false,
      quality: 'highest', // TODO: use RenderingQuality type
      sizeAspectRatio: 1,
      // default value is 0.15
      sizeFactor: 0.2,
    },

    // src/mol-theme/color/element-symbol.ts
    // export const ElementSymbolColorThemeParams
    color: 'element-symbol',
    colorParams: {
      carbonColor: {
        name: 'uniform',
        params: {
          value: 0xaaaaaa,
        },
      },
    },
  },
  StickThick: {
    type: 'ball-and-stick',
    size: 'uniform',
    sizeParams: {},
    typeParams: {
      ignoreHydrogens: false,
      ignoreHydrogensVariant: 'all',
      ignoreLight: false,
      quality: 'highest', // TODO: use RenderingQuality type
      sizeAspectRatio: 1,
      // default value is 0.15
      sizeFactor: 0.25,
    },

    // src/mol-theme/color/element-symbol.ts
    // export const ElementSymbolColorThemeParams
    color: 'element-symbol',
    colorParams: {
      carbonColor: {
        name: 'uniform',
        params: {
          value: 0xaaaaaa,
        },
      },
    },
  },
  StickVeryThick: {
    type: 'ball-and-stick',
    size: 'uniform',
    sizeParams: {},
    typeParams: {
      ignoreHydrogens: false,
      ignoreHydrogensVariant: 'all',
      ignoreLight: false,
      quality: 'highest', // TODO: use RenderingQuality type
      sizeAspectRatio: 1,
      // default value is 0.15
      sizeFactor: 0.3,
    },

    // src/mol-theme/color/element-symbol.ts
    // export const ElementSymbolColorThemeParams
    color: 'element-symbol',
    colorParams: {
      carbonColor: {
        name: 'uniform',
        params: {
          value: 0xaaaaaa,
        },
      },
    },
  },

  // src/mol-repr/structure/representation/ball-and-stick.ts
  // export const BallAndStickRepresentationProvider
  BallAndStick: {
    type: 'ball-and-stick',
    typeParams: {
      ignoreHydrogens: false,
      ignoreHydrogensVariant: 'all',
      ignoreLight: false,
      quality: 'highest', // TODO: use RenderingQuality type
    },

    // src/mol-theme/color/element-symbol.ts
    // export const ElementSymbolColorThemeParams
    color: 'element-symbol',
    colorParams: {
      carbonColor: {
        name: 'uniform',
        params: {
          value: 0xaaaaaa,
        },
      },
    },
  },

  CPK: {
    type: 'spacefill',
    typeParams: {
      ignoreHydrogens: false,
      ignoreHydrogensVariant: 'all',
      ignoreLight: false,
      quality: 'highest', // TODO: use RenderingQuality type
    },

    // src/mol-theme/color/element-symbol.ts
    // export const ElementSymbolColorThemeParams
    color: 'element-symbol',
    colorParams: {
      carbonColor: {
        name: 'uniform',
        params: {
          value: 0xaaaaaa,
        },
      },
    },
  },
} as const

type VoraResidueCtorParams = ConstructorParameters<typeof VoraResidue>

export { VoraResidue, type VoraResidueCtorParams }
export { ReprProps }
