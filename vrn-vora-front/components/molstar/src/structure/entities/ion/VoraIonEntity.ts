import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import type { Component, Structure } from '../../../types'
import type { VoraMolstar } from '../../../VoraMolstar'
import { mapAndExistsAsync } from '../../../utils/async'
import { VoraIonChain } from './VoraIonChain'

const query = StructureSelectionQueries.ion
export class VoraIonEntity {
  static async create(
    vm: VoraMolstar,
    structure: Structure,
    chains: string[],
  ): Promise<VoraIonEntity> {
    const entity = new VoraIonEntity(vm)
    await entity.#initialize(structure, chains)
    return entity
  }

  readonly #vm: VoraMolstar
  readonly chains = new Map<string, VoraIonChain>()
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
      VoraIonChain.create(this.#vm, this.component, chain),
    ).then((comps) => comps.forEach((c) => this.chains.set(c.chain, c)))
  }
}
