import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import type { Component } from '../../../types'
import type { VoraMolstar } from '../../../VoraMolstar'
import { mapAndExistsAsync } from '../../../utils/async'
import type { VoraStructureEntry } from '../../VoraStructureEntry'
import { VoraProteinChain } from '../VoraChain'

const query = StructureSelectionQueries.protein
export class VoraProteinEntity {
  static async create(
    vm: VoraMolstar,
    entry: VoraStructureEntry,
    chains: string[],
  ): Promise<VoraProteinEntity> {
    const entity = new VoraProteinEntity(vm, entry)
    await entity.#initialize(chains)
    return entity
  }

  readonly type = 'protein'
  readonly chains = new Map<string, VoraProteinChain>()
  readonly component!: Component

  readonly #vm: VoraMolstar
  readonly #entry: VoraStructureEntry
  private constructor(vm: VoraMolstar, entry: VoraStructureEntry) {
    this.#vm = vm
    this.#entry = entry
  }
  async #initialize(chains: string[]) {
    const component =
      await this.#vm.plugin.builders.structure.tryCreateComponentFromSelection(
        this.#entry.structure,
        query,
        query.label,
        undefined, // params
      )

    // @ts-expect-error asyncronous component creation
    this.component = component

    return await mapAndExistsAsync(chains, (chain) =>
      VoraProteinChain.create(this.#vm, this.component, chain),
    ).then((comps) => comps.forEach((c) => this.chains.set(c.chain, c)))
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
    this.#vm.cmd.setSubtreeVisibility(this.component, visible)
  }

  toggleVisiblity() {
    this.#vm.cmd.toggleVisibility(this.component)
  }

  toggleCollapsed() {
    this.#vm.cmd.toggleCollapsed(this.component)
  }
}
