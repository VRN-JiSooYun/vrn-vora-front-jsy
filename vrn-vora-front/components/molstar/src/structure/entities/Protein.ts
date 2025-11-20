import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'
import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'

import { VoraChain, type VoraChainCtorParams } from './VoraChain'
import { VoraEntity, type VoraEntityCtorParams } from './VoraEntity'
import { VoraResidue, type VoraResidueCtorParams } from './VoraResidue'
import type { StateBuilder } from 'molstar/lib/mol-state'
import type { ChainIndex } from 'molstar/lib/mol-model/structure'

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

type SequenceMissingPart = {
  missing: {
    polymer_flag?: 'y' | 'n' | undefined
    occupancy_flag: '1' | '0'
  }
  code: string
  labelAsymId: string
  labelCompId: string
  labelSeqId: number
}
type SequencePresentPart = {
  missing: false
  code: string
  labelAsymId: string
  labelCompId: string
  labelSeqId: number
  authSeqId: number
  residue: VoraProteinResidue
}

type Sequence = (SequencePresentPart | SequenceMissingPart)[]

class VoraProteinChain extends VoraChain<VoraProteinResidue> {
  static async create(...params: VoraChainCtorParams) {
    return await new VoraProteinChain(...params).initialized
  }
  protected createResidue(...params: VoraResidueCtorParams) {
    return VoraProteinResidue.create(...params)
  }

  #sequence?: Sequence
  get sequence() {
    this.#sequence ??= this.#buildSequence()
    return this.#sequence
  }

  #buildSequence(): Sequence {
    const model = this.model.model.data!
    const sequence =
      Array.from(model.atomicHierarchy.chains.auth_asym_id.toArray())
        .map((id, idx) => {
          return {
            auth_asym_id: id,
            label_asym_id:
              model.atomicHierarchy.chains.label_asym_id.value(idx),
            chainIndex: idx,
          }
        })
        .filter((c) => c.auth_asym_id === this.chain)
        .map((c) => {
          const entityKey = model.atomicHierarchy.index.getEntityFromChain(
            c.chainIndex as ChainIndex,
          )
          const entitySeq = model.sequence.byEntityKey[entityKey]
          if (!entitySeq || entitySeq.sequence.kind !== 'protein') return []

          return Array.from({ length: entitySeq.sequence.length })
            .map((_, i) => {
              const labelSeqId = entitySeq.sequence.seqId.value(i) // label_seq_id
              const labelCompId = entitySeq.sequence.compId.value(i) // label_comp_id (Residue Name)
              const oneLetterCode = entitySeq.sequence.code.value(i)
              // const idx = entitySeq.sequence.index(i)

              const missing = model.properties.missingResidues.get(
                model.modelNum,
                c.label_asym_id,
                labelSeqId,
              )

              if (missing) {
                return {
                  missing: {
                    polymer_flag: missing.polymer_flag,
                    occupancy_flag: missing.occupancy_flag,
                  },
                  code: oneLetterCode,
                  labelAsymId: c.label_asym_id,
                  labelCompId,
                  labelSeqId,
                } as SequenceMissingPart
              } else {
                const residue = this.residues.find(
                  (r) => r.residue.labelSeqId === labelSeqId,
                )!

                return {
                  missing: false,
                  code: oneLetterCode,
                  labelAsymId: c.label_asym_id,
                  labelCompId,
                  labelSeqId,
                  authSeqId: residue.residue.authSeqId,
                  residue,
                } as SequencePresentPart
              }
            })
            .filter((c) => c !== undefined)
        })
        .find((list) => list.length > 0) ?? []

    return sequence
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
