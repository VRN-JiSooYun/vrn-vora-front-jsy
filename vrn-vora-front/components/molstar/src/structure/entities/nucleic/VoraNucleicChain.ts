import type { Component, Structure } from '../../../types'
import { mapAsync } from '../../../utils/async'
import type { VoraMolstar } from '../../../VoraMolstar'
import { inChain } from '../../query'
import { getResidues } from '../../residue'
import { NucleicCartoonProps } from './representation'
import { VoraNucleicResidue } from './VoraNucleicResidue'

export class VoraNucleicChain {
  static async create(vm: VoraMolstar, structure: Structure, chain: string) {
    const component = new VoraNucleicChain(vm)
    await component.#initialize(structure, chain)
    return component.component == null ? undefined : component
  }

  readonly residues!: VoraNucleicResidue[]
  readonly chain!: string
  readonly component!: Component
  readonly #vm: VoraMolstar
  private constructor(vm: VoraMolstar) {
    this.#vm = vm
  }

  async #initialize(structure: Structure, chain: string) {
    const query = inChain(chain)
    const component =
      await this.#vm.plugin.builders.structure.tryCreateComponentFromSelection(
        structure,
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
      (residue) => VoraNucleicResidue.create(this.#vm, this.component, residue),
    )

    // @ts-expect-error asyncronous component creation
    this.residues = residues
  }

  addDefaultRepr() {
    this.#vm.plugin.builders.structure.representation.addRepresentation(
      this.component,
      NucleicCartoonProps,
      { tag: 'nucleic' },
    )
  }
  get visible(): boolean | 'indeterminate' {
    const visibles = this.residues.filter((r) => r.visible)

    switch (visibles.length) {
      case this.residues.length:
        return true
      case 0:
        return false
      default:
        return 'indeterminate'
    }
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
