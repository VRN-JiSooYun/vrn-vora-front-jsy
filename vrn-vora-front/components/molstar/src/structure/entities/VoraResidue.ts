import type { StateBuilder } from 'molstar/lib/mol-state'
import type { VoraMolstar } from '../../VoraMolstar'
import type { Component, Representation, Residue } from '../../types'
import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'
import { inResidue } from '../query'
import type { ElementIndex } from 'molstar/lib/mol-model/structure'
import type { VoraModel } from './VoraModel'
import type { StructureRepresentationRegistry } from 'molstar/lib/mol-repr/structure/registry'
import { StateTransforms } from 'molstar/lib/mol-plugin-state/transforms'
import type { VoraChain } from './VoraChain'

type RepresentationKey =
  | StructureRepresentationRegistry.BuiltIn
  | 'vora-atom-reprs'
  | `vora-label-${'element' | 'residue' | 'chain'}`

abstract class VoraResidue {
  static readonly EmptySelectionElements = new Set<ElementIndex>()

  readonly residue: Residue
  readonly component!: Component

  readonly selection = {
    state: 'none' as 'none' | 'partial' | 'all',
    elements: VoraResidue.EmptySelectionElements as Set<ElementIndex>,
  }

  #representations: Map<RepresentationKey, Representation> | undefined

  protected readonly vm: VoraMolstar
  readonly model: VoraModel
  readonly chain: VoraChain<VoraResidue>
  protected readonly initialized: Promise<this>
  readonly #lazyComponentInit: boolean
  #componentInitPromise: Promise<Component | undefined> | null = null

  constructor(
    vm: VoraMolstar,
    model: VoraModel,
    chain: VoraChain<VoraResidue>,
    residue: Residue,
    options?: {
      lazyComponentInit?: boolean
    },
  ) {
    this.vm = vm
    this.model = model
    this.chain = chain
    this.residue = residue
    this.#lazyComponentInit = options?.lazyComponentInit === true
    this.initialized = this.#initialize()
  }

  async #initialize() {
    if (!this.#lazyComponentInit) {
      await this.ensureComponent()
    }
    return this
  }

  async ensureComponent() {
    if (
      this.model.metadata.largeStructureAuto &&
      this.vm.managers.structure.chainOnlyMode.value &&
      (this.tag === 'protein' || this.tag === 'nucleic')
    ) {
      return undefined
    }

    if (this.component != null) {
      return this.component
    }

    if (this.#componentInitPromise != null) {
      return await this.#componentInitPromise
    }

    this.#componentInitPromise = this.#createComponent()
    try {
      return await this.#componentInitPromise
    } finally {
      this.#componentInitPromise = null
    }
  }

  async #createComponent() {
    const query = inResidue(this.residue)
    const component =
      await this.vm.plugin.builders.structure.tryCreateComponentFromSelection(
        this.chain.component,
        query,
        query.label,
        undefined, // params
      )

    if (component == null) return

    this.vm.plugin.state.data.updateCellState(component!.ref, {
      isCollapsed: true,
    })

    // @ts-expect-error asyncronous component creation
    this.component = component
    return component
  }

  get visible(): boolean {
    if (this.chain.component?.cell?.state.isHidden) {
      return false
    }
    if (this.component == null) {
      return !this.chain.component.cell?.state.isHidden
    }
    return !this.component.cell?.state.isHidden
  }

  get exportName() {
    return `${this.chain.exportName}_${this.residue.labelCompId}_${this.residue.authSeqId}`
  }

  setSubtreeVisibility(visible: boolean) {
    if (this.component == null) return
    this.vm.cmd.setSubtreeVisibility(this.component, visible)
  }
  toggleVisibility() {
    if (this.component == null) return
    this.vm.cmd.toggleVisibility(this.component)
  }

  toggleCollapsed() {
    if (this.component == null) return
    this.vm.cmd.toggleCollapsed(this.component)
  }

  _refreshSelection(indices: Set<ElementIndex>) {
    if (indices.size === 0) {
      this.selection.elements = VoraResidue.EmptySelectionElements
      this.selection.state = 'none'
      return
    }

    const selected = new Set<ElementIndex>()
    const total = this.residue.elements.length
    for (const elementIndex of this.residue.elements) {
      if (indices.has(elementIndex as ElementIndex))
        selected.add(elementIndex as ElementIndex)
    }

    this.selection.elements =
      selected.size > 0 ? selected : VoraResidue.EmptySelectionElements
    this.selection.state =
      selected.size === 0 ? 'none' : selected.size === total ? 'all' : 'partial'
  }

  offRepr(reprType: RepresentationKey) {
    const repr = this.#representations?.get(reprType)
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
    return this.#buildReprOn(
      builder,
      this.component,
      props,
      retainIsHidden,
      true,
    )
  }

  buildDefaultReprOn(
    builder: StateBuilder.Root,
    component: Component,
    retainIsHidden = false,
  ) {
    return this.#buildReprOn(
      builder,
      component,
      this.defaultReprProps,
      retainIsHidden,
      false,
    )
  }

  #buildReprOn(
    builder: StateBuilder.Root,
    component: Component,
    props: StructureRepresentationBuiltInProps,
    retainIsHidden: boolean,
    trackOnResidue: boolean,
  ) {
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
        component,
        props,
        // tag is optional, BUT
        // if tag exists, molstar use applyOrUpdateTagged method to update exists repr
        // useful for vora specific repr group control
        // and retaining theme (color or transparency) when change repr
        { tag: key, initialState: { isHidden: false } },
      )

    if (!retainIsHidden)
      this.vm.plugin.state.data.updateCellState(repr.ref, { isHidden: false })

    if (trackOnResidue) {
      if (this.#representations == null) {
        this.#representations = new Map()
      }
      this.#representations.set(key, repr)
    }
  }

  hasRepr(reprType: RepresentationKey) {
    return this.#representations?.has(reprType) ?? false
  }

  getRepr(reprType: RepresentationKey) {
    return this.#representations?.get(reprType)
  }

  *iterRepresentations() {
    if (this.#representations == null) return
    yield* this.#representations.values()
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
    const repr = this.#representations?.get('vora-atom-reprs')
    if (repr == null) return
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

  showAllHydrogens(builder: StateBuilder.Root) {
    const repr = this.#representations?.get('vora-atom-reprs')
    if (repr == null) return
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
