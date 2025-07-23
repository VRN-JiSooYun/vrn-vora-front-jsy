import type { Component, Structure } from '../../../types'
import type { VoraMolstar } from '../../../VoraMolstar'
import { createChainComponentPairs } from '../../componentUtils'
import { lipidWithChain } from './query'

export class VoraLipidEntity {
  static readonly Type = 'lipid'
  static async create(
    vm: VoraMolstar,
    structure: Structure,
    chains: string[],
  ): Promise<VoraLipidEntity> {
    const entity = new VoraLipidEntity(vm)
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
      lipidWithChain,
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
          type: 'ball-and-stick',
          typeParams: {
            ignoreHydrogens: false,
            ignoreHydrogensVariant: 'all',
            ignoreLight: false,
            quality: 'highest', // TODO: use RenderingQuality type
          },
          color: undefined,
          colorParams: {},
        },
        { tag: VoraLipidEntity.Type },
      )
    }
  }
}
