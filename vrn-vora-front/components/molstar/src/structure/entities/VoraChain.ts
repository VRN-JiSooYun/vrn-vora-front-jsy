import type { ElementIndex } from 'molstar/lib/mol-model/structure'
import { StructureElement } from 'molstar/lib/mol-model/structure'
import type { Component, Structure } from '../../types'
import { mapAsync } from '../../utils/async'
import type { VoraMolstar } from '../../VoraMolstar'
import { inChain } from '../query'
import { getResidues } from '../residue'
import { type VoraResidue, type VoraResidueCtorParams } from './VoraResidue'
import type { VoraModel } from './VoraModel'
import type { VoraEntity } from './VoraEntity'
import { OrderedSet } from 'molstar/lib/mol-data/int'

abstract class VoraChain<VoraResidueWithType extends VoraResidue> {
  readonly chain: string
  readonly residues!: VoraResidueWithType[]
  readonly component?: Component
  #collapsed = true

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
    const component = await (async () => {
      if (!this.vm.managers.structure.createChainComponents) return undefined

      const query = inChain(chain)
      return await this.vm.plugin.builders.structure.tryCreateComponentFromSelection(
        structure,
        query,
        query.label,
        undefined, // params
      )
    })()

    // @ts-expect-error asyncronous component creation
    this.chain = chain
    // @ts-expect-error asyncronous component creation
    this.component = component

    if (this.component != null) {
      this.vm.plugin.state.data.updateCellState(
        component!.cell!.transform.ref,
        {
          isCollapsed: true,
        },
      )
      this.#collapsed = true
    }

    const residueSource = this.component ?? this.entity.component
    if (residueSource == null) return

    const residues = await mapAsync(
      getResidues(residueSource, chain),
      (residue) => this.createResidue(this.vm, this.model, this, residue),
    )
    if (residues.length === 0) return undefined

    // @ts-expect-error asyncronous component creation
    this.residues = residues

    return this
  }

  get isCollapsed() {
    if (this.component != null) return !!this.component.cell?.state.isCollapsed
    return this.#collapsed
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

  toLoci(remapToStructure = this.model.structure.data) {
    const sourceStructure = this.component?.data ?? this.entity.component?.data
    if (sourceStructure == null || remapToStructure == null) return undefined

    const elementIndexSet = new Set<ElementIndex>(
      this.residues.flatMap(
        (residue) => Array.from(residue.residue.elements) as ElementIndex[],
      ),
    )
    const elements = sourceStructure.units.flatMap((unit) => {
      const indices: number[] = []
      for (let i = 0; i < unit.elements.length; i++) {
        const element = unit.elements[i]!
        if (!elementIndexSet.has(element)) continue
        indices.push(i)
      }
      if (indices.length === 0) return []

      return [
        {
          unit,
          indices: OrderedSet.ofSortedArray(indices as any),
        },
      ]
    })

    const loci = StructureElement.Loci(sourceStructure, elements as any)
    if (sourceStructure === remapToStructure) return loci
    return StructureElement.Loci.remap(loci, remapToStructure)
  }

  toStructure() {
    const loci = this.toLoci()
    if (loci == null || StructureElement.Loci.isEmpty(loci)) return undefined
    return StructureElement.Loci.toStructure(loci)
  }

  setSubtreeVisibility(visible: boolean) {
    if (this.component != null) {
      this.vm.cmd.setSubtreeVisibility(this.component, visible)
      return
    }

    for (const residue of this.residues) {
      residue.setSubtreeVisibility(visible)
    }
  }
  toggleVisiblity() {
    this.setSubtreeVisibility(this.visible !== true)
  }

  toggleCollapsed() {
    if (this.component != null) {
      this.vm.cmd.toggleCollapsed(this.component)
      return
    }

    this.#collapsed = !this.#collapsed
    this.vm.managers.structure.changed.next({ reason: 'ui' })
  }

  _refreshSelection(indices: Set<ElementIndex>) {
    const effectiveIdxs = new Set<ElementIndex>(
      this.residues.flatMap(
        (residue) => Array.from(residue.residue.elements) as ElementIndex[],
      ),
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
