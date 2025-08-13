import type { Component, Structure } from '../../types'
import { mapAsync } from '../../utils/async'
import type { VoraMolstar } from '../../VoraMolstar'
import { inChain } from '../query'
import { getResidues } from '../residue'
import {
  type VoraResidue,
  type VoraResidueCtorParams,
  VoraIonResidue,
  VoraLigandResidue,
  VoraLipidResidue,
  VoraNucleicResidue,
  VoraProteinResidue,
  VoraWaterResidue,
} from './VoraResidue'

abstract class VoraChain<VoraResidueWithType extends VoraResidue> {
  readonly chain: string
  readonly residues!: VoraResidueWithType[]
  readonly component!: Component
  protected readonly vm: VoraMolstar
  protected readonly initialized: Promise<this | undefined>

  constructor(vm: VoraMolstar, structure: Structure, chain: string) {
    this.vm = vm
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
      (residue) => this.createResidue(this.vm, this.component, residue),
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
  setSubtreeVisibility(visible: boolean) {
    this.vm.cmd.setSubtreeVisibility(this.component, visible)
  }
  toggleVisiblity() {
    this.vm.cmd.toggleVisibility(this.component)
  }

  toggleCollapsed() {
    this.vm.cmd.toggleCollapsed(this.component)
  }

  protected abstract createResidue(
    ...params: VoraResidueCtorParams
  ): Promise<VoraResidueWithType>
}

type VoraChainCtorParams = ConstructorParameters<typeof VoraChain>

class VoraProteinChain extends VoraChain<VoraProteinResidue> {
  static async create(...params: VoraChainCtorParams) {
    return await new VoraProteinChain(...params).initialized
  }

  protected createResidue(...params: VoraResidueCtorParams) {
    return VoraProteinResidue.create(...params)
  }
}
class VoraNucleicChain extends VoraChain<VoraNucleicResidue> {
  static async create(...params: VoraChainCtorParams) {
    return await new VoraNucleicChain(...params).initialized
  }

  protected createResidue(...params: VoraResidueCtorParams) {
    return VoraNucleicResidue.create(...params)
  }
}
class VoraLigandChain extends VoraChain<VoraLigandResidue> {
  static async create(...params: VoraChainCtorParams) {
    return await new VoraLigandChain(...params).initialized
  }

  protected createResidue(...params: VoraResidueCtorParams) {
    return VoraLigandResidue.create(...params)
  }
}
class VoraLipidChain extends VoraChain<VoraLipidResidue> {
  static async create(...params: VoraChainCtorParams) {
    return await new VoraLipidChain(...params).initialized
  }

  protected createResidue(...params: VoraResidueCtorParams) {
    return VoraLipidResidue.create(...params)
  }
}
class VoraIonChain extends VoraChain<VoraIonResidue> {
  static async create(...params: VoraChainCtorParams) {
    return await new VoraIonChain(...params).initialized
  }

  protected createResidue(...params: VoraResidueCtorParams) {
    return VoraIonResidue.create(...params)
  }
}
class VoraWaterChain extends VoraChain<VoraWaterResidue> {
  static async create(...params: VoraChainCtorParams) {
    return await new VoraWaterChain(...params).initialized
  }

  protected createResidue(...params: VoraResidueCtorParams) {
    return VoraWaterResidue.create(...params)
  }
}

export type { VoraChain, VoraChainCtorParams }
export {
  VoraProteinChain,
  VoraNucleicChain,
  VoraLigandChain,
  VoraLipidChain,
  VoraIonChain,
  VoraWaterChain,
}
