import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { VoraChain, type VoraChainCtorParams } from './VoraChain'
import { VoraEntity, type VoraEntityCtorParams } from './VoraEntity'
import {
  ReprProps,
  VoraResidue,
  type VoraResidueCtorParams,
} from './VoraResidue'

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
    return ReprProps.BallAndStick
  }
}

class VoraLipidChain extends VoraChain<VoraLipidResidue> {
  static async create(...params: VoraChainCtorParams<VoraLipidResidue>) {
    return await new VoraLipidChain(...params).initialized
  }

  protected createResidue(...params: VoraResidueCtorParams) {
    return VoraLipidResidue.create(...params)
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

  protected createChain(...params: VoraChainCtorParams<VoraLipidResidue>) {
    return VoraLipidChain.create(...params)
  }
}

export { VoraLipidResidue, VoraLipidChain, VoraLipidEntity }
