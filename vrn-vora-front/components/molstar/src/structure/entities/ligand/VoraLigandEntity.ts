import type { Structure } from '../../../types'
import type { VoraMolstar } from '../../../VoraMolstar'
import { VoraLigandChainComponent } from './VoraLigandChainComponent'

export class VoraLigandEntity {
  static async create(
    vm: VoraMolstar,
    structure: Structure,
    chains: string[],
  ): Promise<VoraLigandEntity> {
    const entity = new VoraLigandEntity(vm)
    await entity.#initialize(structure, chains)
    return entity
  }
  readonly #vm: VoraMolstar
  readonly components = new Map<string, VoraLigandChainComponent>()
  private constructor(vm: VoraMolstar) {
    this.#vm = vm
  }
  async #initialize(structure: Structure, chains: string[]) {
    return Promise.all(
      chains.map((chain) =>
        VoraLigandChainComponent.create(this.#vm, structure, chain),
      ),
    ).then((comps) => {
      comps
        .filter((comp) => comp != null)
        .forEach((comp) => this.components.set(comp.chain, comp))
    })
  }
}
