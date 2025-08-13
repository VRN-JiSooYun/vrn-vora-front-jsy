import type { StateBuilder } from 'molstar/lib/mol-state'
import type { VoraMolstar } from '../../VoraMolstar'
import type { Component, Residue } from '../../types'
import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'
import { inResidue } from '../query'

import { ProteinCartoonProps } from './protein/representation'
import { NucleicCartoonProps } from './nucleic/representation'
import { IonSpacefillProps } from './ion/representation'
import { LigandBallAndStickProps } from './ligand/representation'
import { LipidBallAndStickProps } from './lipid/representation'
import { WaterBallAndStickProps } from './water/representation'

abstract class VoraResidue {
  readonly residue: Residue
  readonly component!: Component
  protected readonly vm: VoraMolstar
  protected readonly initialized: Promise<this>

  constructor(vm: VoraMolstar, chainComponent: Component, residue: Residue) {
    this.vm = vm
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
  }

  protected abstract get tag(): string
  protected abstract get defaultReprProps(): StructureRepresentationBuiltInProps
}

type VoraResidueCtorParams = ConstructorParameters<typeof VoraResidue>

class VoraProteinResidue extends VoraResidue {
  static async create(...params: VoraResidueCtorParams) {
    return await new VoraProteinResidue(...params).initialized
  }
  private constructor(...params: VoraResidueCtorParams) {
    super(...params)
  }

  get tag(): string {
    return 'protein'
  }
  get defaultReprProps() {
    return ProteinCartoonProps
  }
}

class VoraNucleicResidue extends VoraResidue {
  static async create(...params: VoraResidueCtorParams) {
    return await new VoraNucleicResidue(...params).initialized
  }
  private constructor(...params: VoraResidueCtorParams) {
    super(...params)
  }

  get tag(): string {
    return 'nucleic'
  }
  get defaultReprProps() {
    return NucleicCartoonProps
  }
}

class VoraLigandResidue extends VoraResidue {
  static async create(...params: VoraResidueCtorParams) {
    return await new VoraLigandResidue(...params).initialized
  }
  private constructor(...params: VoraResidueCtorParams) {
    super(...params)
  }

  get tag(): string {
    return 'ligand'
  }
  get defaultReprProps() {
    return LigandBallAndStickProps
  }
}

class VoraLipidResidue extends VoraResidue {
  static async create(...params: VoraResidueCtorParams) {
    return await new VoraLipidResidue(...params).initialized
  }
  private constructor(...params: VoraResidueCtorParams) {
    super(...params)
  }

  get tag(): string {
    return 'lipid'
  }
  get defaultReprProps() {
    return LipidBallAndStickProps
  }
}

class VoraIonResidue extends VoraResidue {
  static async create(...params: VoraResidueCtorParams) {
    return await new VoraIonResidue(...params).initialized
  }
  private constructor(...params: VoraResidueCtorParams) {
    super(...params)
  }

  get tag(): string {
    return 'ion'
  }
  get defaultReprProps() {
    return IonSpacefillProps
  }
}

class VoraWaterResidue extends VoraResidue {
  static async create(...params: VoraResidueCtorParams) {
    return await new VoraWaterResidue(...params).initialized
  }
  private constructor(...params: VoraResidueCtorParams) {
    super(...params)
  }

  get tag(): string {
    return 'water'
  }
  get defaultReprProps() {
    return WaterBallAndStickProps
  }
}

export type { VoraResidue, VoraResidueCtorParams }
export {
  VoraProteinResidue,
  VoraNucleicResidue,
  VoraLigandResidue,
  VoraLipidResidue,
  VoraIonResidue,
  VoraWaterResidue,
}
