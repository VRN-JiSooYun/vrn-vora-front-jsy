import type { StateBuilder } from 'molstar/lib/mol-state'
import type { Component, Residue } from '../../../types'
import type { VoraMolstar } from '../../../VoraMolstar'
import { LigandBallAndStickProps } from './representation'
import { inResidue } from '../../query'

export class VoraLigandResidue {
  static async create(
    vm: VoraMolstar,
    chainComponent: Component,
    residue: Residue,
  ) {
    const component = new VoraLigandResidue(vm)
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
    const query = inResidue(residue)
    const component =
      await this.#vm.plugin.builders.structure.tryCreateComponentFromSelection(
        chainComponent,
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

  buildDefaultRepr(builder: StateBuilder.Root) {
    const repr =
      this.#vm.plugin.builders.structure.representation.buildRepresentation(
        builder,
        this.component,
        LigandBallAndStickProps,
        { tag: 'ligand' }, // options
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
