import type { Component, Structure } from '../../../types'
import type { VoraMolstar } from '../../../VoraMolstar'
import { createChainComponentPairs } from '../../componentUtils'
import { nucleicWithChain } from './query'

export class VoraNucleicEntity {
  static readonly Type = 'nucleic'
  static async create(
    vmc: VoraMolstar,
    structure: Structure,
    chains: string[],
  ): Promise<VoraNucleicEntity> {
    const entity = new VoraNucleicEntity(vmc)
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
      nucleicWithChain,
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
          type: 'cartoon',
          typeParams: {
            ignoreHydrogens: false,
            ignoreHydrogensVariant: 'all',
            ignoreLight: false,
            quality: 'highest', // TODO: use RenderingQuality type
          },
          color: undefined,
          colorParams: {},
        },
        { tag: VoraNucleicEntity.Type },
      )
    }
  }
}
