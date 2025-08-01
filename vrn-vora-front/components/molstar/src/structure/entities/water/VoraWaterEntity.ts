import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import type { Component, Structure } from '../../../types'
import type { VoraMolstar } from '../../../VoraMolstar'
import { VoraWaterChain } from './VoraWaterChain'
import { mapAndExistsAsync } from '../../../utils/async'

const query = StructureSelectionQueries.water
export class VoraWaterEntity {
  static async create(
    vm: VoraMolstar,
    structure: Structure,
    chains: string[],
  ): Promise<VoraWaterEntity> {
    const entity = new VoraWaterEntity(vm)
    await entity.#initialize(structure, chains)
    return entity
  }
  readonly #vm: VoraMolstar
  readonly chains = new Map<string, VoraWaterChain>()
  readonly component!: Component

  private constructor(vm: VoraMolstar) {
    this.#vm = vm
  }
  async #initialize(structure: Structure, chains: string[]) {
    const component =
      await this.#vm.plugin.builders.structure.tryCreateComponentFromSelection(
        structure,
        query,
        query.label,
        undefined, // params
      )

    // @ts-expect-error asyncronous component creation
    this.component = component

    return await mapAndExistsAsync(chains, (chain) =>
      VoraWaterChain.create(this.#vm, this.component, chain),
    ).then((comps) => comps.forEach((c) => this.chains.set(c.chain, c)))
  }
}
