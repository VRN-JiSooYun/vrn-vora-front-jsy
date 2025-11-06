import type { StateBuilder } from 'molstar/lib/mol-state'
import type { VoraMolstar } from '../../VoraMolstar'
import type { Component, Representation, Residue } from '../../types'
import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'
import { inResidue } from '../query'
import type { ElementIndex } from 'molstar/lib/mol-model/structure'
import type { VoraModel } from './VoraModel'

abstract class VoraResidue {
  readonly residue: Residue
  readonly component!: Component

  readonly selection = {
    state: 'none' as 'none' | 'partial' | 'all',
    elements: new Set<ElementIndex>(),
  }

  readonly representations = new Map<string, Representation>()

  protected readonly vm: VoraMolstar
  protected readonly model: VoraModel
  protected readonly initialized: Promise<this>

  constructor(
    vm: VoraMolstar,
    model: VoraModel,
    chainComponent: Component,
    residue: Residue,
  ) {
    this.vm = vm
    this.model = model
    this.residue = residue
    this.initialized = this.#initialize(chainComponent)
  }

  async #initialize(chainComponent: Component) {
    const query = inResidue(this.residue)
    const component =
      await this.vm.plugin.builders.structure.tryCreateComponentFromSelection(
        chainComponent,
        query,
        query.label,
        undefined, // params
      )

    this.vm.plugin.state.data.updateCellState(component!.cell!.transform.ref, {
      isCollapsed: true,
    })

    // @ts-expect-error asyncronous component creation
    this.component = component

    return this
  }

  get visible(): boolean {
    return !this.component.cell?.state.isHidden
  }
  setSubtreeVisibility(visible: boolean) {
    this.vm.cmd.setSubtreeVisibility(this.component, visible)
  }
  toggleVisibility() {
    this.vm.cmd.toggleVisibility(this.component)
  }

  toggleCollapsed() {
    this.vm.cmd.toggleCollapsed(this.component)
  }

  _refreshSelection(indices: Set<ElementIndex>) {
    const es = new Set(this.residue.elements.map((e) => e.index))
    const idxs = indices.intersection(es)

    this.selection.elements = idxs
    this.selection.state =
      idxs.size === 0 ? 'none' : idxs.size === es.size ? 'all' : 'partial'
  }

  deleteRepr(builder: StateBuilder.Root, reprType: string) {
    const repr = this.representations.get(reprType)
    if (repr) {
      this.representations.delete(reprType)
      builder.delete(repr)
      // !!! YOU SHOULD MAKE SURE UPDATE SUCCESSFULLY DONE
    }
  }

  buildRepr(
    builder: StateBuilder.Root,
    props: StructureRepresentationBuiltInProps,
  ) {
    if (props.type && this.representations.has(props.type))
      this.deleteRepr(builder, props.type)

    const tag = (() => {
      const isAtomRepr = AtomReprKeys.includes(
        props.type as (typeof AtomReprKeys)[number],
      )

      if (isAtomRepr) {
        AtomReprKeys.forEach((type) => this.representations.delete(type))
        return 'vora-atom-reprs'
      } else {
        return undefined
      }
    })()

    const repr =
      this.vm.plugin.builders.structure.representation.buildRepresentation(
        builder,
        this.component,
        props,
        // if tag exists, molstar use applyOrUpdateTagged method to update exists repr
        // maybe useful for vora specific repr group control
        { tag }, // options
      )

    this.representations.set(props.type!, repr)
  }

  buildLineRepr(builder: StateBuilder.Root) {
    return this.buildRepr(builder, ReprProps.Line)
  }
  buildStickRepr(builder: StateBuilder.Root) {
    return this.buildRepr(builder, ReprProps.Stick)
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

  protected abstract get tag(): string
  protected abstract get defaultReprProps(): StructureRepresentationBuiltInProps
}

const AtomReprKeys = ['line', 'stick', 'ball-and-stick', 'spacefill'] as const

const ReprProps: Record<
  'Line' | 'Stick' | 'BallAndStick' | 'CPK',
  StructureRepresentationBuiltInProps
> = {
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

  Stick: {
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
