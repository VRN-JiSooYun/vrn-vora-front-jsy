import type { Component, Structure } from '../../../types'
import type { VoraMolstar } from '../../../VoraMolstar'
import { createChainComponentPairs } from '../../componentUtils'
import { proteinWithChain } from './query'

export class VoraProteinEntity {
  static readonly Type = 'protein'
  static async create(
    vm: VoraMolstar,
    structure: Structure,
    chains: string[],
  ): Promise<VoraProteinEntity> {
    const entity = new VoraProteinEntity(vm)
    await entity.#initialize(structure, chains)
    return entity
  }
  readonly #vm: VoraMolstar
  readonly components = new Map<string, Component>()
  private constructor(vm: VoraMolstar) {
    this.#vm = vm
  }
  async #initialize(structure: Structure, chains: string[]) {
    const chainCompPairs = await createChainComponentPairs(
      this.#vm.plugin,
      structure,
      proteinWithChain,
      chains,
    )

    for (const { chain, component } of chainCompPairs)
      this.components.set(chain, component)
  }

  addDefaultReprs() {
    for (const component of this.components.values()) {
      this.#vm.plugin.builders.structure.representation.addRepresentation(
        component,
        {
          type: 'cartoon',
          typeParams: {
            ignoreHydrogens: false,
            ignoreHydrogensVariant: 'all',
            ignoreLight: false,
            quality: 'highest', // TODO: use RenderingQuality type
          },
        },
        { tag: VoraProteinEntity.Type },
      )
    }
  }
}
