import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { VoraChain, type VoraChainCtorParams } from './VoraChain'
import { VoraEntity, type VoraEntityCtorParams } from './VoraEntity'
import {
  ReprProps,
  VoraResidue,
  type VoraResidueCtorParams,
} from './VoraResidue'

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
    return ReprProps.BallAndStick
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

export { VoraLigandResidue, VoraLigandChain, VoraLigandEntity }
