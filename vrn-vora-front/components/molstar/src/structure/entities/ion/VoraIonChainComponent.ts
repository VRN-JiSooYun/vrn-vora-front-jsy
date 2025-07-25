import type { Component, Structure } from '../../../types'
import type { VoraMolstar } from '../../../VoraMolstar'
import { ionWithChain } from './query'

export class VoraIonChainComponent {
  static async create(vm: VoraMolstar, structure: Structure, chain: string) {
    const component = new VoraIonChainComponent(vm)
    await component.#initialize(structure, chain)
    return component.component == null ? undefined : component
  }

  readonly chain!: string
  readonly component!: Component
  readonly #vm: VoraMolstar
  private constructor(vm: VoraMolstar) {
    this.#vm = vm
  }

  async #initialize(structure: Structure, chain: string) {
    const query = ionWithChain(chain)
    const component =
      await this.#vm.plugin.builders.structure.tryCreateComponentFromSelection(
        structure,
        query,
        query.label,
        undefined, // params
      )

    // @ts-expect-error asyncronous component creation
    this.chain = chain
    // @ts-expect-error asyncronous component creation
    this.component = component
  }

  addDefaultRepr() {
    this.#vm.plugin.builders.structure.representation.addRepresentation(
      this.component,
      {
        type: 'spacefill',
        typeParams: {
          ignoreHydrogens: false,
          ignoreHydrogensVariant: 'all',
          ignoreLight: false,
          quality: 'highest', // TODO: use RenderingQuality type
        },
        color: undefined,
        colorParams: {
          carbonColor: { name: 'element-symbol', params: {} },
        },
      },
      { tag: 'ion' },
    )
  }
}
