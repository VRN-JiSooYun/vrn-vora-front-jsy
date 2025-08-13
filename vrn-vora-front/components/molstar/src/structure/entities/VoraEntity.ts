import {
  StructureSelectionQueries,
  type StructureSelectionQuery,
} from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import type { Component, Structure } from '../../types'
import type { VoraMolstar } from '../../VoraMolstar'
import {
  VoraIonChain,
  VoraLigandChain,
  VoraLipidChain,
  VoraNucleicChain,
  VoraProteinChain,
  VoraWaterChain,
  type VoraChain,
  type VoraChainCtorParams,
} from './VoraChain'
import type {
  VoraIonResidue,
  VoraLigandResidue,
  VoraLipidResidue,
  VoraNucleicResidue,
  VoraProteinResidue,
  VoraResidue,
  VoraWaterResidue,
} from './VoraResidue'
import { mapAndExistsAsync } from '../../utils/async'

abstract class VoraEntity<
  VoraChainWithType extends VoraChain<VoraResidueWithType>,
  VoraResidueWithType extends VoraResidue,
> {
  readonly component!: Component

  readonly chains = new Map<string, VoraChainWithType>()
  protected readonly vm: VoraMolstar
  protected readonly initialized: Promise<this>

  constructor(vm: VoraMolstar, structure: Structure, chains: string[]) {
    this.vm = vm
    this.initialized = this.#initialize(structure, chains)
  }

  async #initialize(structure: Structure, chains: string[]) {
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
      this.createChain(this.vm, this.component, chain),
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

  abstract get type(): string
  protected abstract get query(): StructureSelectionQuery
  protected abstract createChain(
    ...params: VoraChainCtorParams
  ): Promise<VoraChainWithType | undefined>
}

type VoraEntityCtorParams = ConstructorParameters<typeof VoraEntity>

class VoraProteinEntity extends VoraEntity<
  VoraProteinChain,
  VoraProteinResidue
> {
  static async create(...params: VoraEntityCtorParams) {
    return await new VoraProteinEntity(...params).initialized
  }

  get type() {
    return 'protein'
  }

  get query() {
    return StructureSelectionQueries.protein
  }

  protected createChain(...params: VoraChainCtorParams) {
    return VoraProteinChain.create(...params)
  }
}
class VoraNucleicEntity extends VoraEntity<
  VoraNucleicChain,
  VoraNucleicResidue
> {
  static async create(...params: VoraEntityCtorParams) {
    return await new VoraNucleicEntity(...params).initialized
  }

  get type() {
    return 'nucleic'
  }

  get query() {
    return StructureSelectionQueries.nucleic
  }

  protected createChain(...params: VoraChainCtorParams) {
    return VoraNucleicChain.create(...params)
  }
}
class VoraLigandEntity extends VoraEntity<VoraLigandChain, VoraLigandResidue> {
  static async create(...params: VoraEntityCtorParams) {
    return await new VoraLigandEntity(...params).initialized
  }

  get type() {
    return 'ligand'
  }

  get query() {
    return StructureSelectionQueries.ligand
  }

  protected createChain(...params: VoraChainCtorParams) {
    return VoraLigandChain.create(...params)
  }
}
class VoraLipidEntity extends VoraEntity<VoraLipidChain, VoraLipidResidue> {
  static async create(...params: VoraEntityCtorParams) {
    return await new VoraLipidEntity(...params).initialized
  }

  get type() {
    return 'lipid'
  }

  get query() {
    return StructureSelectionQueries.lipid
  }

  protected createChain(...params: VoraChainCtorParams) {
    return VoraLipidChain.create(...params)
  }
}
class VoraIonEntity extends VoraEntity<VoraIonChain, VoraIonResidue> {
  static async create(...params: VoraEntityCtorParams) {
    return await new VoraIonEntity(...params).initialized
  }

  get type() {
    return 'ion'
  }

  get query() {
    return StructureSelectionQueries.ion
  }

  protected createChain(...params: VoraChainCtorParams) {
    return VoraIonChain.create(...params)
  }
}
class VoraWaterEntity extends VoraEntity<VoraWaterChain, VoraWaterResidue> {
  static async create(...params: VoraEntityCtorParams) {
    return await new VoraWaterEntity(...params).initialized
  }

  get type() {
    return 'water'
  }

  get query() {
    return StructureSelectionQueries.water
  }

  protected createChain(...params: VoraChainCtorParams) {
    return VoraWaterChain.create(...params)
  }
}

export type { VoraEntity, VoraEntityCtorParams }
export {
  VoraProteinEntity,
  VoraNucleicEntity,
  VoraLigandEntity,
  VoraLipidEntity,
  VoraIonEntity,
  VoraWaterEntity,
}
