import type { ElementIndex } from 'molstar/lib/mol-model/structure'
import type { Component, Structure } from '../../types'
import { mapAsync } from '../../utils/async'
import type { VoraMolstar } from '../../VoraMolstar'
import { inChain } from '../query'
import { getResidues } from '../residue'
import { type VoraResidue, type VoraResidueCtorParams } from './VoraResidue'
import type { VoraModel } from './VoraModel'
import type { VoraEntity } from './VoraEntity'

abstract class VoraChain<VoraResidueWithType extends VoraResidue> {
  readonly chain: string
  readonly residues!: VoraResidueWithType[]
  readonly component!: Component

  readonly selection = {
    state: 'none' as 'none' | 'partial' | 'all',
  }

  protected readonly vm: VoraMolstar
  readonly model: VoraModel
  readonly entity: VoraEntity<
    VoraChain<VoraResidueWithType>,
    VoraResidueWithType
  >
  protected readonly initialized: Promise<this | undefined>

  constructor(
    vm: VoraMolstar,
    model: VoraModel,
    structure: Structure,
    entity: VoraEntity<VoraChain<VoraResidueWithType>, VoraResidueWithType>,
    chain: string,
  ) {
    this.vm = vm
    this.model = model
    this.entity = entity
    this.chain = chain
    this.initialized = this.#initialize(structure, chain)
  }

  async #initialize(structure: Structure, chain: string) {
    const query = inChain(chain)
    const component =
      await this.vm.plugin.builders.structure.tryCreateComponentFromSelection(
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

    this.vm.plugin.state.data.updateCellState(component!.cell!.transform.ref, {
      isCollapsed: true,
    })

    const residues = await mapAsync(
      getResidues(this.component, chain),
      (residue) => this.createResidue(this.vm, this.model, this, residue),
    )

    // @ts-expect-error asyncronous component creation
    this.residues = residues

    return this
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

  get exportName() {
    return `${this.entity.exportName}_${this.chain}`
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

  _refreshSelection(indices: Set<ElementIndex>) {
    const effectiveIdxs = new Set(
      this.component.data!.units.flatMap((u) => Array.from(u.elements)),
    ).intersection(indices)

    let state = 0 as number | 'partial'
    for (const residue of this.residues) {
      residue._refreshSelection(effectiveIdxs)

      if (state !== 'partial') {
        switch (residue.selection.state) {
          case 'all':
            state++
            break
          case 'partial':
            state = 'partial'
            break
        }
      }
    }

    this.selection.state =
      state === 0 ? 'none' : state === this.residues.length ? 'all' : 'partial'
  }

  protected abstract createResidue(
    ...params: VoraResidueCtorParams
  ): Promise<VoraResidueWithType>
}

type VoraChainCtorParams<VoraResidueWithType extends VoraResidue> =
  ConstructorParameters<typeof VoraChain<VoraResidueWithType>>

export { VoraChain, type VoraChainCtorParams }
