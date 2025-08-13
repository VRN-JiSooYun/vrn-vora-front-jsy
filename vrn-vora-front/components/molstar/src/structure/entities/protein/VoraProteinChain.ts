import type { Component } from '../../../types'
import type { VoraMolstar } from '../../../VoraMolstar'
import { inChain } from '../../query'
import { ProteinCartoonProps } from './representation'
import { getResidues } from '../../residue'
import { mapAsync } from '../../../utils/async'
import type { VoraProteinEntity } from './VoraProteinEntity'
import { VoraProteinResidue } from '../VoraResidue'

export class VoraProteinChain {
  static async create(
    vm: VoraMolstar,
    entity: VoraProteinEntity,
    chain: string,
  ) {
    const component = new VoraProteinChain(vm, entity)
    await component.#initialize(chain)
    return component.component == null ? undefined : component
  }

  readonly residues!: VoraProteinResidue[]
  readonly chain!: string
  readonly component!: Component

  readonly #vm: VoraMolstar
  readonly #entity: VoraProteinEntity

  private constructor(vm: VoraMolstar, entity: VoraProteinEntity) {
    this.#vm = vm
    this.#entity = entity
  }

  async #initialize(chain: string) {
    const query = inChain(chain)
    const component =
      await this.#vm.plugin.builders.structure.tryCreateComponentFromSelection(
        this.#entity.component,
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
