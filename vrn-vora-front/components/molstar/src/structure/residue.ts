import { type ElementIndex, type Unit } from 'molstar/lib/mol-model/structure'
import type { Component, Residue } from '../types'

function normalizeChainId(chainId: string | undefined | null) {
  const normalized = chainId?.trim()
  if (
    normalized == null ||
    normalized.length === 0 ||
    normalized === '.' ||
    normalized === '?'
  ) {
    return undefined
  }
  return normalized
}

/**
 *
 * @param component
 * @param chain - auth_asym_id
 * @returns
 */
export function getResidues(component: Component, chain: string): Residue[] {
  const structure = component.data!
  const model = structure.model
  const chains = model.atomicHierarchy.chains
  const chainAtomSegments = model.atomicHierarchy.chainAtomSegments

  const all: Residue[] = []
  for (const unit of structure.units) {
    const elements = unit.elements as unknown as Int32Array
    const residues: Residue[] = Map.groupBy(
      elements
        .values()
        .map((eIdx) => {
          const chainIdx = chainAtomSegments.index[eIdx]
          if (chainIdx == null) return undefined
          const chainId =
            normalizeChainId(chains.label_asym_id.value(chainIdx)) ??
            normalizeChainId(chains.auth_asym_id.value(chainIdx))
          if (chainId !== chain) return undefined

          return {
            rIdx: (unit as Unit.Atomic).residueIndex[eIdx]!,
            eIdx: eIdx as ElementIndex,
            lAtomId: model.atomicHierarchy.atoms.label_atom_id.value(eIdx),
          }
        })
        .filter((entry) => entry != null),
      (e) => e.rIdx,
    )
      .entries()
      .map(([rIdx, elems]) => {
        const authSeqId = model.atomicHierarchy.residues.auth_seq_id.value(rIdx)

        const labelSeqId =
          model.atomicHierarchy.residues.label_seq_id.value(rIdx)

        const labelCompId = model.atomicHierarchy.atoms.label_comp_id.value(
          elems[0]!.eIdx,
        )

        const elements = Int32Array.from(
          elems.sort((a, b) => a.eIdx - b.eIdx).map((e) => e.eIdx),
        )

        return {
          index: rIdx,
          chain: chain,
          authSeqId,
          labelCompId,
          labelSeqId,
          elements,
        }
      })
      .toArray()

    all.push(...residues)
  }
  return all
}

export function getResidueCountAndSeed(
  component: Component,
  chain: string,
): { count: number; seed?: Residue } {
  const structure = component.data!
  const model = structure.model

  let count = 0
  let seed: Residue | undefined

  for (const unit of structure.units) {
    const elements = unit.elements as unknown as Int32Array
    if (elements.length === 0) continue

    let prevResidueIndex = -1
    for (const eIdx of elements) {
      const residueIndex = (unit as Unit.Atomic).residueIndex[eIdx]!
      if (residueIndex === prevResidueIndex) continue

      count += 1
      prevResidueIndex = residueIndex

      if (seed == null) {
        seed = {
          index: residueIndex,
          chain,
          authSeqId:
            model.atomicHierarchy.residues.auth_seq_id.value(residueIndex),
          labelCompId: model.atomicHierarchy.atoms.label_comp_id.value(
            eIdx as ElementIndex,
          ),
          labelSeqId:
            model.atomicHierarchy.residues.label_seq_id.value(residueIndex),
          elements: Int32Array.of(eIdx as ElementIndex),
        }
      }
    }
  }

  return { count, seed }
}
