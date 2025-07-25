import type { Structure } from '../../../types'
import type { VoraMolstar } from '../../../VoraMolstar'
import { VoraWaterChainComponent } from './VoraWaterChainComponent'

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
  readonly components = new Map<string, VoraWaterChainComponent>()
  private constructor(vm: VoraMolstar) {
    this.#vm = vm
  }
  async #initialize(structure: Structure, chains: string[]) {
    return Promise.all(
      chains.map((chain) =>
        VoraWaterChainComponent.create(this.#vm, structure, chain),
      ),
    ).then((comps) => {
      comps
        .filter((comp) => comp != null)
        .forEach((comp) => this.components.set(comp.chain, comp))
    })
  }
}
