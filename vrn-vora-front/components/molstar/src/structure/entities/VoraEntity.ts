import { type StructureSelectionQuery } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import type { Component } from '../../types'
import type { VoraMolstar } from '../../VoraMolstar'
import { type VoraChain, type VoraChainCtorParams } from './VoraChain'
import type { VoraResidue } from './VoraResidue'
import { mapAndExistsAsync } from '../../utils/async'
import type { VoraStructureEntry } from '../VoraStructureEntry'
import type { ElementIndex } from 'molstar/lib/mol-model/structure'

abstract class VoraEntity<
  VoraChainWithType extends VoraChain<VoraResidueWithType>,
  VoraResidueWithType extends VoraResidue,
> {
  readonly component!: Component

  readonly selection = {
    state: 'none' as 'none' | 'partial' | 'all',
  }

  readonly chains = new Map<string, VoraChainWithType>()
  protected readonly vm: VoraMolstar
  protected readonly entry: VoraStructureEntry
  protected readonly initialized: Promise<this>

  constructor(vm: VoraMolstar, entry: VoraStructureEntry) {
    this.vm = vm
    this.entry = entry
    this.initialized = this.#initialize()
  }

  async #initialize() {
    const { structure, chains } = this.entry

    const component =
      await this.vm.plugin.builders.structure.tryCreateComponentFromSelection(
        structure,
        this.query,
        this.query.label,
        undefined, // params
      )

    // @ts-expect-error asyncronous component creation
    this.component = component

    await mapAndExistsAsync(chains, (chain) =>
      this.createChain(this.vm, this.entry, this.component, chain),
    ).then((comps) => comps.forEach((c) => this.chains.set(c.chain, c)))

    return this
  }

  get visible(): boolean | 'indeterminate' {
    const visibles = this.chains.values().map((c) => c.visible)

    let visibleCount = 0
    let invisibleCount = 0
    for (const visible of visibles) {
      if (visible === 'indeterminate') return 'indeterminate'

      if (visible) {
        visibleCount++
      } else {
        invisibleCount++
      }

      if (visibleCount > 0 && invisibleCount > 0) {
        return 'indeterminate'
      }
    }

    return visibleCount > 0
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
    for (const chain of this.chains.values()) {
      chain._refreshSelection(effectiveIdxs)

      if (state !== 'partial') {
        switch (chain.selection.state) {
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
      state === 0 ? 'none' : state === this.chains.size ? 'all' : 'partial'
  }

  abstract get type(): string
  protected abstract get query(): StructureSelectionQuery
  protected abstract createChain(
    ...params: VoraChainCtorParams
  ): Promise<VoraChainWithType | undefined>
}

type VoraEntityCtorParams = ConstructorParameters<typeof VoraEntity>

export { VoraEntity, type VoraEntityCtorParams }
