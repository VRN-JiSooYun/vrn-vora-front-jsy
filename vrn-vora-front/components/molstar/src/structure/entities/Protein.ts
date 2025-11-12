import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'
import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'

import { VoraChain, type VoraChainCtorParams } from './VoraChain'
import { VoraEntity, type VoraEntityCtorParams } from './VoraEntity'
import { VoraResidue, type VoraResidueCtorParams } from './VoraResidue'
import type { StateBuilder } from 'molstar/lib/mol-state'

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
    const props = structuredClone(ProteinCartoonProps)
    props.colorParams = {
      value: this.model.entry.color,
    }
    return props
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
      ProteinSecondaryStructureProps,
      retainIsHidden,
    )
  }
}

class VoraProteinChain extends VoraChain<VoraProteinResidue> {
  static async create(...params: VoraChainCtorParams) {
    return await new VoraProteinChain(...params).initialized
  }

  protected createResidue(...params: VoraResidueCtorParams) {
    return VoraProteinResidue.create(...params)
  }
}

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
const ProteinCartoonProps: StructureRepresentationBuiltInProps = {
  type: 'cartoon',
  typeParams: {
    radialSegments: 10,
    ignoreHydrogens: false,
    ignoreHydrogensVariant: 'all',
    ignoreLight: false,
    quality: 'highest', // TODO: use RenderingQuality type
  },
  color: 'uniform',
} as const

const ProteinSecondaryStructureProps: StructureRepresentationBuiltInProps = {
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
// ,
// sizeFactor: 1,
// visuals: [
//   'polymer-trace',
//   //  'polymer-gap',
//   'nucleotide-ring',
//   'nucleotide-atomic-ring-fill',
//   'nucleotide-atomic-bond',
//   'nucleotide-atomic-element',
// ],

export { VoraProteinResidue, VoraProteinChain, VoraProteinEntity }
