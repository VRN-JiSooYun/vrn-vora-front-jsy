import type { Structure, Component } from '../../../types'
import type { VoraMolstar } from '../../../VoraMolstar'
import { proteinWithChain } from './query'
import { VoraProteinResidueComponent } from './VoraProteinResidueComponent'
import { ProteinCartoonProps } from './representation'
import { getResidues } from '../../residue'

export class VoraProteinChainComponent {
  static async create(vm: VoraMolstar, entity: Structure, chain: string) {
    const component = new VoraProteinChainComponent(vm)
    await component.#initialize(entity, chain)
    return component.component == null ? undefined : component
  }

  readonly residues!: VoraProteinResidueComponent[]
  readonly chain!: string
  readonly component!: Component
  readonly #vm: VoraMolstar

  private constructor(vm: VoraMolstar) {
    this.#vm = vm
  }

  async #initialize(entity: Structure, chain: string) {
    const query = proteinWithChain(chain)
    const component =
      await this.#vm.plugin.builders.structure.tryCreateComponentFromSelection(
        entity,
        query,
        query.label,
        undefined, // params
      )

    // @ts-expect-error asyncronous component creation
    this.chain = chain
    // @ts-expect-error asyncronous component creation
    this.component = component

    if (this.component == null) return

    const residues = await Promise.all(
      getResidues(this.component, chain).map((residue) =>
        VoraProteinResidueComponent.create(this.#vm, this.component, residue),
      ),
    )

    // @ts-expect-error asyncronous component creation
    this.residues = residues
  }

  addDefaultRepr() {
    this.#vm.plugin.builders.structure.representation.addRepresentation(
      this.component,
      ProteinCartoonProps,
      { tag: 'protein' },
    )
  }
}
