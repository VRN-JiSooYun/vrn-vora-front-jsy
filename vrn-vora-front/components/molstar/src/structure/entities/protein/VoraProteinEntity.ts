import type { Structure } from '../../../types'
import type { VoraMolstar } from '../../../VoraMolstar'
import { VoraProteinChainComponent } from './VoraProteinChainComponent'

export class VoraProteinEntity {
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
  readonly components = new Map<string, VoraProteinChainComponent>()
  private constructor(vm: VoraMolstar) {
    this.#vm = vm
  }
  async #initialize(structure: Structure, chains: string[]) {
    return Promise.all(
      chains.map((chain) =>
        VoraProteinChainComponent.create(this.#vm, structure, chain),
      ),
    ).then((comps) => {
      comps
        .filter((comp) => comp != null)
        .forEach((comp) => this.components.set(comp.chain, comp))
    })
  }
}
