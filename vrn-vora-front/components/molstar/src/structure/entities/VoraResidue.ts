import type { StateBuilder } from 'molstar/lib/mol-state'
import type { VoraMolstar } from '../../VoraMolstar'
import type { Component, Representation, Residue } from '../../types'
import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'
import { inResidue } from '../query'
import type { VoraStructureEntry } from '../VoraStructureEntry'

abstract class VoraResidue {
  readonly residue: Residue
  readonly component!: Component

  readonly reprsentations = new Map<string, Representation>()

  protected readonly vm: VoraMolstar
  protected readonly entry: VoraStructureEntry
  protected readonly initialized: Promise<this>

  constructor(
    vm: VoraMolstar,
    entry: VoraStructureEntry,
    chainComponent: Component,
    residue: Residue,
  ) {
    this.vm = vm
    this.entry = entry
    this.residue = residue
    this.initialized = this.#initialize(chainComponent)
  }

  async #initialize(chainComponent: Component) {
    const query = inResidue(this.residue)
    const component =
      await this.vm.plugin.builders.structure.tryCreateComponentFromSelection(
        chainComponent,
        query,
        query.label,
        undefined, // params
      )

    this.vm.plugin.state.data.updateCellState(component!.cell!.transform.ref, {
      isCollapsed: true,
    })

    // @ts-expect-error asyncronous component creation
    this.component = component

    return this
  }

  get visible(): boolean {
    return !this.component.cell?.state.isHidden
  }
  setSubtreeVisibility(visible: boolean) {
    this.vm.cmd.setSubtreeVisibility(this.component, visible)
  }
  toggleVisiblity() {
    this.vm.cmd.toggleVisibility(this.component)
  }

  toggleCollapsed() {
    this.vm.cmd.toggleCollapsed(this.component)
  }

  buildDefaultRepr(builder: StateBuilder.Root) {
    const repr =
      this.vm.plugin.builders.structure.representation.buildRepresentation(
        builder,
        this.component,
        this.defaultReprProps,
        { tag: this.tag }, // options
      )

    this.reprsentations.set(this.defaultReprProps.type!, repr)
  }

  protected abstract get tag(): string
  protected abstract get defaultReprProps(): StructureRepresentationBuiltInProps
}

type VoraResidueCtorParams = ConstructorParameters<typeof VoraResidue>

export { VoraResidue, type VoraResidueCtorParams }
