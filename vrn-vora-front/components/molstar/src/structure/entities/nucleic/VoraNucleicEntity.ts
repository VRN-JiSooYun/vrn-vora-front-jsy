import type { Structure } from '../../../types'
import type { VoraMolstar } from '../../../VoraMolstar'
import { VoraNucleicChainComponent } from './VoraNucleicChainComponent'

export class VoraNucleicEntity {
  static async create(
    vm: VoraMolstar,
    structure: Structure,
    chains: string[],
  ): Promise<VoraNucleicEntity> {
    const entity = new VoraNucleicEntity(vm)
    await entity.#initialize(structure, chains)
    return entity
  }
  readonly #vm: VoraMolstar
  readonly components = new Map<string, VoraNucleicChainComponent>()
  private constructor(vm: VoraMolstar) {
    this.#vm = vm
  }
  async #initialize(structure: Structure, chains: string[]) {
    return Promise.all(
      chains.map((chain) =>
        VoraNucleicChainComponent.create(this.#vm, structure, chain),
      ),
    ).then((comps) => {
      comps
        .filter((comp) => comp != null)
        .forEach((comp) => this.components.set(comp.chain, comp))
    })
  }
}
