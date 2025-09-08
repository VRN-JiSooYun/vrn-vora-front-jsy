import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { VoraChain, type VoraChainCtorParams } from './VoraChain'
import { VoraEntity, type VoraEntityCtorParams } from './VoraEntity'
import { VoraResidue, type VoraResidueCtorParams } from './VoraResidue'
import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'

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

// src/mol-repr/structure/representation/ball-and-stick.ts
// export const BallAndStickRepresentationProvider

const LigandBallAndStickProps: StructureRepresentationBuiltInProps = {
  type: 'ball-and-stick',
  typeParams: {
    ignoreHydrogens: false,
    ignoreHydrogensVariant: 'all',
    ignoreLight: false,
    quality: 'highest', // TODO: use RenderingQuality type
  },

  // src/mol-theme/color/element-symbol.ts
  // export const ElementSymbolColorThemeParams
  color: 'element-symbol',
  colorParams: {
    carbonColor: {
      name: 'uniform',
      params: {
        value: 0xaaaaaa,
      },
    },
  },
} as const

const LigandStickOnlyProps: StructureRepresentationBuiltInProps = {
  type: 'ball-and-stick',
  size: 'uniform',
  sizeParams: {},
  typeParams: {
    ignoreHydrogens: false,
    ignoreHydrogensVariant: 'all',
    ignoreLight: false,
    quality: 'highest', // TODO: use RenderingQuality type
    sizeAspectRatio: 1,
    // default value is 0.15
    sizeFactor: 0.2,
  },
  color: undefined,
  colorParams: {},
} as const

export { VoraLigandResidue, VoraLigandChain, VoraLigandEntity }
