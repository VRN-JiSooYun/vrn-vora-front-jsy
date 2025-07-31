import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import type { Component, Structure } from '../../../types'
import type { VoraMolstar } from '../../../VoraMolstar'
import { VoraLipidChain } from './VoraLipidChain'
import { mapAndExistsAsync } from '../../../utils/async'

const query = StructureSelectionQueries.lipid
export class VoraLipidEntity {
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
  readonly chains = new Map<string, VoraLipidChain>()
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
      VoraLipidChain.create(this.#vm, this.component, chain),
    ).then((comps) => comps.forEach((c) => this.chains.set(c.chain, c)))
  }
}
