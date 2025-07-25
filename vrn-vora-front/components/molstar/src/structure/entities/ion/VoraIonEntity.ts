import type { Structure } from '../../../types'
import type { VoraMolstar } from '../../../VoraMolstar'
import { VoraIonChainComponent } from './VoraIonChainComponent'

export class VoraIonEntity {
  static readonly Type = 'ion'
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
  readonly components = new Map<string, VoraIonChainComponent>()
  private constructor(vm: VoraMolstar) {
    this.#vm = vm
  }
  async #initialize(structure: Structure, chains: string[]) {
    return Promise.all(
      chains.map((chain) =>
        VoraIonChainComponent.create(this.#vm, structure, chain),
      ),
    ).then((comps) => {
      comps
        .filter((comp) => comp != null)
        .forEach((comp) => this.components.set(comp.chain, comp))
    })
  }
}
