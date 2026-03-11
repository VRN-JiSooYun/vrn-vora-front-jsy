import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { VoraChain, type VoraChainCtorParams } from './VoraChain'
import { VoraEntity, type VoraEntityCtorParams } from './VoraEntity'
import {
  ReprProps,
  VoraResidue,
  type VoraResidueCtorParams,
} from './VoraResidue'
import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'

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
    return ReprProps.CPK
  }
}
class VoraIonChain extends VoraChain<VoraIonResidue> {
  static async create(...params: VoraChainCtorParams<VoraIonResidue>) {
    return await new VoraIonChain(...params).initialized
  }

  protected createResidue(...params: VoraResidueCtorParams) {
    return VoraIonResidue.create(...params)
  }
}

class VoraIonEntity extends VoraEntity<VoraIonChain, VoraIonResidue> {
  static async create(...params: VoraEntityCtorParams) {
    return await new VoraIonEntity(...params).initialized
  }

  get type() {
    return 'ion'
  }

  protected get defaultEntityReprProps(): StructureRepresentationBuiltInProps {
    return IonEntityDefaultProps
  }

  get query() {
    return StructureSelectionQueries.ion
  }

  protected createChain(...params: VoraChainCtorParams<VoraIonResidue>) {
    return VoraIonChain.create(...params)
  }
}

const IonEntityDefaultProps: StructureRepresentationBuiltInProps = {
  type: 'ball-and-stick',
  color: 'element-symbol',
} as const

export { VoraIonResidue, VoraIonChain, VoraIonEntity }
