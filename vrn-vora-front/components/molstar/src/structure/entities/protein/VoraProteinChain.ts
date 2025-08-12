import type { Structure, Component } from '../../../types'
import type { VoraMolstar } from '../../../VoraMolstar'
import { inChain } from '../../query'
import { VoraProteinResidue } from './VoraProteinResidue'
import { ProteinCartoonProps } from './representation'
import { getResidues } from '../../residue'
import { mapAsync } from '../../../utils/async'

export class VoraProteinChain {
  static async create(vm: VoraMolstar, entity: Structure, chain: string) {
    const component = new VoraProteinChain(vm)
    await component.#initialize(entity, chain)
    return component.component == null ? undefined : component
  }

  readonly residues!: VoraProteinResidue[]
  readonly chain!: string
  readonly component!: Component
  readonly #vm: VoraMolstar

  private constructor(vm: VoraMolstar) {
    this.#vm = vm
  }

  async #initialize(entity: Structure, chain: string) {
    const query = inChain(chain)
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

    this.#vm.plugin.state.data.updateCellState(component!.cell!.transform.ref, {
      isCollapsed: true,
    })

    const residues = await mapAsync(
      getResidues(this.component, chain),
      (residue) => VoraProteinResidue.create(this.#vm, this.component, residue),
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
