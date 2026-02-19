import type { ElementIndex } from 'molstar/lib/mol-model/structure'
import type { Component, Structure } from '../../types'
import type { VoraMolstar } from '../../VoraMolstar'
import { inChain, inChainResidues } from '../query'
import { getResidues } from '../residue'
import { type VoraResidue, type VoraResidueCtorParams } from './VoraResidue'
import type { VoraModel } from './VoraModel'
import type { VoraEntity } from './VoraEntity'

abstract class VoraChain<VoraResidueWithType extends VoraResidue> {
  static readonly DEFAULT_REPR_CHUNK_TRIGGER_RESIDUES = 10000
  static readonly DEFAULT_REPR_CHUNK_SIZE = 2000

  readonly chain: string
  readonly residues!: VoraResidueWithType[]
  readonly component!: Component
  readonly defaultReprComponents!: Component[]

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

    const residues = [] as VoraResidueWithType[]
    const sourceResidues = getResidues(this.component, chain)
    for (const sourceResidue of sourceResidues) {
      const residue = await this.createResidue(
        this.vm,
        this.model,
        this,
        sourceResidue,
      )
      residues.push(residue)
    }

    // @ts-expect-error asyncronous component creation
    this.residues = residues

    const defaultReprComponents = await this.#createDefaultReprComponents(
      residues,
    )
    // @ts-expect-error asynchronous component creation
    this.defaultReprComponents = defaultReprComponents

    return this
  }

  async #createDefaultReprComponents(residues: VoraResidueWithType[]) {
    if (
      residues.length < VoraChain.DEFAULT_REPR_CHUNK_TRIGGER_RESIDUES ||
      this.component == null
    ) {
      return [this.component]
    }

    const authSeqIds = Array.from(
      new Set(residues.map((residue) => residue.residue.authSeqId)),
    )

    if (authSeqIds.length < VoraChain.DEFAULT_REPR_CHUNK_TRIGGER_RESIDUES) {
      return [this.component]
    }

    authSeqIds.sort((a, b) => a - b)
    const chunks: Component[] = []

    for (
      let i = 0;
      i < authSeqIds.length;
      i += VoraChain.DEFAULT_REPR_CHUNK_SIZE
    ) {
      const chunkIds = authSeqIds.slice(i, i + VoraChain.DEFAULT_REPR_CHUNK_SIZE)
      const query = inChainResidues(this.chain, chunkIds)

      const chunkComponent =
        await this.vm.plugin.builders.structure.tryCreateComponentFromSelection(
          this.component,
          query,
          query.label,
          undefined,
        )

      if (chunkComponent == null) continue

      this.vm.plugin.state.data.updateCellState(chunkComponent.ref, {
        isCollapsed: true,
      })
      chunks.push(chunkComponent)
    }

    return chunks.length > 0 ? chunks : [this.component]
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
    let state = 0 as number | 'partial'
    for (const residue of this.residues) {
      residue._refreshSelection(indices)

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
