import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { VoraChain, type VoraChainCtorParams } from './VoraChain'
import { VoraEntity, type VoraEntityCtorParams } from './VoraEntity'
import {
  ReprProps,
  VoraResidue,
  type VoraResidueCtorParams,
} from './VoraResidue'
import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'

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
    return ReprProps.BallAndStick
  }
}
class VoraWaterChain extends VoraChain<VoraWaterResidue> {
  static async create(...params: VoraChainCtorParams<VoraWaterResidue>) {
    return await new VoraWaterChain(...params).initialized
  }

  protected createResidue(...params: VoraResidueCtorParams) {
    return VoraWaterResidue.create(...params)
  }
}

class VoraWaterEntity extends VoraEntity<VoraWaterChain, VoraWaterResidue> {
  static async create(...params: VoraEntityCtorParams) {
    return await new VoraWaterEntity(...params).initialized
  }

  get type() {
    return 'water'
  }

  protected get defaultEntityReprProps(): StructureRepresentationBuiltInProps {
    return WaterEntityDefaultProps
  }

  get query() {
    return StructureSelectionQueries.water
  }

  protected createChain(...params: VoraChainCtorParams<VoraWaterResidue>) {
    return VoraWaterChain.create(...params)
  }
}

const WaterEntityDefaultProps: StructureRepresentationBuiltInProps = {
  type: 'ball-and-stick',
  color: 'element-symbol',
} as const

export { VoraWaterResidue, VoraWaterChain, VoraWaterEntity }
