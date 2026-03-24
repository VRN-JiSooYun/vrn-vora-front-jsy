import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'
import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { getProteinOneLetterCode } from 'molstar/lib/mol-model/sequence/constants'
import type { Color } from 'molstar/lib/mol-util/color'

import { VoraChain, type VoraChainCtorParams } from './VoraChain'
import {
  VoraEntity,
  type BuildDefaultReprOptions,
  type VoraEntityCtorParams,
} from './VoraEntity'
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

const SequenceMissingPartCannotGuess = {
  missing: true,
  code: '_',
  title: 'Missing _',
} as const

type SequenceMissingPartCannotGuess = typeof SequenceMissingPartCannotGuess

type SequenceCIFMissingPart = {
  missing: {
    polymer_flag?: 'y' | 'n' | undefined
    occupancy_flag: '1' | '0'
  }
  code: string
  labelAsymId: string
  labelCompId: string
  labelSeqId: number
  title: string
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

type Sequence = (
  | SequencePresentPart
  | SequenceMissingPartCannotGuess
  | SequenceCIFMissingPart
)[]

class VoraProteinChain extends VoraChain<VoraProteinResidue> {
  static async create(...params: VoraChainCtorParams<VoraProteinResidue>) {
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

    if (this.model.entry.format === 'mmcif' && this.model.hasEntityPolySeq) {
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

            // https://mmcif.wwpdb.org/dictionaries/mmcif_pdbx_v40.dic/Items/_entity_poly_seq.num.html
            //
            // The value of _entity_poly_seq.num must uniquely and sequentially identify a record in the ENTITY_POLY_SEQ list.
            // Note that this item must be a number and that the sequence numbers **must progress in increasing numerical order.**
            //
            // so, we can assume that _entity_poly_seq.num increases by 1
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
                    title: `Missing: LABEL ASYM [${c.label_asym_id}] COMP [${labelCompId}] SEQ [${labelSeqId}]`,
                  } as SequenceCIFMissingPart
                } else {
                  const residue = this.residues.find(
                    (r) => r.residue.labelSeqId === labelSeqId,
                  )

                  return residue
                    ? ({
                        missing: false,
                        code: oneLetterCode,
                        labelAsymId: c.label_asym_id,
                        labelCompId,
                        labelSeqId,
                        authSeqId: residue.residue.authSeqId,
                        residue,
                      } as SequencePresentPart)
                    : // spcified on _entity_poly_seq & not specified as missing residue
                      // but not found in residues -> should not happen! (see above comment)
                      // then we fill this part with just '_'
                      SequenceMissingPartCannotGuess
                }
              })
              .filter((c) => c !== undefined)
          })
          .find((list) => list.length > 0) ?? []
      return sequence
    } else if (
      this.model.entry.format === 'pdb' ||
      this.model.entry.format === 'mmcif'
    ) {
      const first = this.residues.at(0)
      if (!first) return []

      const residues = this.residues.values()
      const sequence = [] as Sequence

      // PDB
      let index = first.residue.authSeqId
      do {
        const r = residues.next()
        if (r.done) break

        const residue = r.value
        while (residue.residue.authSeqId > index) {
          sequence.push(SequenceMissingPartCannotGuess)
          index++
        }

        sequence.push({
          missing: false,
          code: getProteinOneLetterCode(residue.residue.labelCompId),
          labelAsymId: '_',
          labelCompId: residue.residue.labelCompId,
          labelSeqId: residue.residue.labelSeqId,
          authSeqId: residue.residue.authSeqId,
          residue,
        })
        index++
      } while (true)

      return sequence
    } else {
      // Unsupported format
      return []
    }
  }
}
// return StateObjectSelector for protein entity, which can be used to create component with StructureSelectionQueries.protein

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

  protected get defaultEntityReprProps(): StructureRepresentationBuiltInProps {
    return getProteinEntityDefaultProps(false, this.model.entry.color)
  }

  override buildDefaultRepr(
    builder: StateBuilder.Root,
    opts?: BuildDefaultReprOptions,
  ) {
    return this.buildRepr(
      builder,
      getProteinEntityDefaultProps(
        opts?.protein?.showPolymerGap ?? false,
        this.model.entry.color,
      ),
      this.defaultEntityReprTag,
    )
  }

  get query() {
    return StructureSelectionQueries.protein
  }

  protected createChain(...params: VoraChainCtorParams<VoraProteinResidue>) {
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

const ProteinCartoonVisualsWithoutGap = ['polymer-trace']
const ProteinCartoonVisualsWithGap = ['polymer-trace', 'polymer-gap']

function getProteinEntityDefaultProps(
  showPolymerGap: boolean,
  color: Color,
): StructureRepresentationBuiltInProps {
  return {
    type: 'cartoon',
    color: 'uniform',
    colorParams: { value: color },
    typeParams: {
      visuals: showPolymerGap
        ? ProteinCartoonVisualsWithGap
        : ProteinCartoonVisualsWithoutGap,
    },
  } as StructureRepresentationBuiltInProps
}

export { VoraProteinResidue, VoraProteinChain, VoraProteinEntity }
