import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { VoraChain, type VoraChainCtorParams } from './VoraChain'
import { VoraEntity, type VoraEntityCtorParams } from './VoraEntity'
import { VoraResidue, type VoraResidueCtorParams } from './VoraResidue'
import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'
import type { StateBuilder } from 'molstar/lib/mol-state'

class VoraNucleicResidue extends VoraResidue {
  static async create(...params: VoraResidueCtorParams) {
    return await new VoraNucleicResidue(...params).initialized
  }
  private constructor(
    vm: VoraResidueCtorParams[0],
    model: VoraResidueCtorParams[1],
    chain: VoraResidueCtorParams[2],
    residue: VoraResidueCtorParams[3],
    options?: VoraResidueCtorParams[4],
  ) {
    super(vm, model, chain, residue, {
      ...options,
      lazyComponentInit: true,
    })
  }

  get tag(): string {
    return 'nucleic'
  }
  get defaultReprProps() {
    return NucleicCartoonProps
  }

  buildCartoonRepr(builder: StateBuilder.Root) {
    return this.buildDefaultRepr(builder)
  }

  buildCartoonSecondaryStructureRepr(
    builder: StateBuilder.Root,
    retainIsHidden = true,
  ) {
    return this.buildRepr(
      builder,
      NucleicSecondaryStructureProps,
      retainIsHidden,
    )
  }
}

class VoraNucleicChain extends VoraChain<VoraNucleicResidue> {
  static async create(...params: VoraChainCtorParams<VoraNucleicResidue>) {
    return await new VoraNucleicChain(...params).initialized
  }

  protected createResidue(...params: VoraResidueCtorParams) {
    return VoraNucleicResidue.create(...params)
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

  protected createChain(...params: VoraChainCtorParams<VoraNucleicResidue>) {
    return VoraNucleicChain.create(...params)
  }
}

const NucleicCartoonProps: StructureRepresentationBuiltInProps = {
  type: 'cartoon',
  typeParams: {
    ignoreHydrogens: false,
    ignoreHydrogensVariant: 'all',
    ignoreLight: false,
    quality: 'highest', // TODO: use RenderingQuality type
  },
  color: undefined,
  colorParams: {},
} as const

const NucleicSecondaryStructureProps: StructureRepresentationBuiltInProps = {
  type: 'cartoon',
  typeParams: {
    radialSegments: 10,
    ignoreHydrogens: false,
    ignoreHydrogensVariant: 'all',
    ignoreLight: false,
    quality: 'highest', // TODO: use RenderingQuality type
  },
  color: 'secondary-structure',
} as const

export { VoraNucleicResidue, VoraNucleicChain, VoraNucleicEntity }
