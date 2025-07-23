import type { Component, Structure } from '../../../types'
import type { VoraMolstar } from '../../../VoraMolstar'
import { createChainComponentPairs } from '../../componentUtils'
import { waterWithChain } from './query'

export class VoraWaterEntity {
  static readonly Type = 'water'
  static async create(
    vmc: VoraMolstar,
    structure: Structure,
    chains: string[],
  ): Promise<VoraWaterEntity> {
    const entity = new VoraWaterEntity(vmc)
    await entity.#initialize(structure, chains)
    return entity
  }
  readonly #vmc: VoraMolstar
  readonly components = new Map<string, Component>()
  private constructor(vmc: VoraMolstar) {
    this.#vmc = vmc
  }
  async #initialize(structure: Structure, chains: string[]) {
    const chainCompPairs = await createChainComponentPairs(
      this.#vmc.plugin,
      structure,
      waterWithChain,
      chains,
    )

    for (const { chain, component } of chainCompPairs)
      this.components.set(chain, component)
  }

  addDefaultReprs() {
    for (const component of this.components.values()) {
      this.#vmc.plugin.builders.structure.representation.addRepresentation(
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
          colorParams: {
            carbonColor: { name: 'element-symbol', params: {} },
          },
        },
        { tag: VoraWaterEntity.Type },
      )
    }
  }
}
