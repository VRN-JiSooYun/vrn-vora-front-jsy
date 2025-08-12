import type { VoraMolstar } from '../../../VoraMolstar'
import type { Component, Residue } from '../../../types'
import { ProteinCartoonProps } from './representation'
import { inResidue } from '../../query'
import type { StateBuilder } from 'molstar/lib/mol-state'
import type { VoraProteinChain } from './VoraProteinChain'

export class VoraProteinResidue {
  static async create(
    vm: VoraMolstar,
    chain: VoraProteinChain,
    residue: Residue,
  ) {
    const component = new VoraProteinResidue(vm, chain)
    await component.#initialize(residue)
    return component
  }

  readonly residue!: Residue
  readonly component!: Component

  readonly #vm: VoraMolstar
  readonly #chain: VoraProteinChain

  private constructor(vm: VoraMolstar, chain: VoraProteinChain) {
    this.#vm = vm
    this.#chain = chain
  }

  async #initialize(residue: Residue) {
    const query = inResidue(residue)
    const component =
      await this.#vm.plugin.builders.structure.tryCreateComponentFromSelection(
        this.#chain.component,
        query,
        query.label,
        undefined, // params
      )

    this.#vm.plugin.state.data.updateCellState(component!.cell!.transform.ref, {
      isCollapsed: true,
    })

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

    // TODO - maintain repr list
  }

  get visible(): boolean {
    return !this.component.cell?.state.isHidden
  }
  setSubtreeVisibility(visible: boolean) {
    this.#vm.cmd.setSubtreeVisibility(this.component, visible)
  }
  toggleVisiblity() {
    this.#vm.cmd.toggleVisibility(this.component)
  }

  toggleCollapsed() {
    this.#vm.cmd.toggleCollapsed(this.component)
  }
}
