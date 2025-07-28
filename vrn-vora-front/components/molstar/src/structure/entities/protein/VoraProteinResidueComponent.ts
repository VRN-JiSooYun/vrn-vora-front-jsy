import type { VoraMolstar } from '../../../VoraMolstar'
import type { Component, Residue } from '../../../types'
import { ProteinCartoonProps } from './representation'
import { proteinResidue } from './query'
import type { StateBuilder } from 'molstar/lib/mol-state'

export class VoraProteinResidueComponent {
  static async create(
    vm: VoraMolstar,
    chainComponent: Component,
    residue: Residue,
  ) {
    const component = new VoraProteinResidueComponent(vm)
    await component.#initialize(chainComponent, residue)
    return component
  }

  readonly residue!: Residue
  readonly component!: Component
  readonly #vm: VoraMolstar

  private constructor(vm: VoraMolstar) {
    this.#vm = vm
  }

  async #initialize(chainComponent: Component, residue: Residue) {
    const query = proteinResidue(residue)
    const component =
      await this.#vm.plugin.builders.structure.tryCreateComponentFromSelection(
        chainComponent,
        query,
        query.label,
        undefined, // params
      )

    // @ts-expect-error asyncronous component creation
    this.residue = residue

    // @ts-expect-error asyncronous component creation
    this.component = component
  }

  // async addDefaultRepr() {
  //   await this.#vm.plugin.builders.structure.representation.addRepresentation(
  //     this.component,
  //     ProteinCartoonProps,
  //     { tag: 'protein' },
  //   )
  // }

  buildDefaultRepr(builder: StateBuilder.Root) {
    const repr =
      this.#vm.plugin.builders.structure.representation.buildRepresentation(
        builder,
        this.component,
        ProteinCartoonProps,
        { tag: 'protein' }, // options
      )

    // repr.cell!.obj!.data.repr
  }
}
