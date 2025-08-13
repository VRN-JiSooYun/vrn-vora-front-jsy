import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { VoraChain, type VoraChainCtorParams } from './VoraChain'
import { VoraEntity, type VoraEntityCtorParams } from './VoraEntity'
import { VoraResidue, type VoraResidueCtorParams } from './VoraResidue'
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
    return WaterBallAndStickProps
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

const WaterBallAndStickProps: StructureRepresentationBuiltInProps = {
  type: 'ball-and-stick',
  typeParams: {
    ignoreHydrogens: false,
    ignoreHydrogensVariant: 'all',
    ignoreLight: false,
    quality: 'highest', // TODO: use RenderingQuality type
  },
  color: undefined,
  colorParams: {
    carbonColor: { name: 'element-symbol', params: {} },
  },
} as const

export { VoraWaterResidue, VoraWaterChain, VoraWaterEntity }
