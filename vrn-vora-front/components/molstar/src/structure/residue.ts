import type { ElementIndex, Unit } from 'molstar/lib/mol-model/structure'
import type { Component, Residue } from '../types'

/**
 *
 * @param component
 * @param chain - auth_asym_id
 * @returns
 */
export function getResidues(component: Component, chain: string): Residue[] {
  const structure = component.data!
  const model = structure.model

  const all: Residue[] = []
  for (const unit of structure.units) {
    const elements = unit.elements as unknown as Int32Array
    const residues: Residue[] = Map.groupBy(
      elements.values().map((eIdx) => ({
        rIdx: (unit as Unit.Atomic).residueIndex[eIdx]!,
        eIdx: eIdx as ElementIndex,
      })),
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
          authSeqId: model.atomicHierarchy.residues.auth_seq_id.value(
            residueIndex,
          ),
          labelCompId: model.atomicHierarchy.atoms.label_comp_id.value(
            eIdx as ElementIndex,
          ),
          labelSeqId: model.atomicHierarchy.residues.label_seq_id.value(
            residueIndex,
          ),
          elements: Int32Array.of(eIdx as ElementIndex),
        }
      }
    }
  }

  return { count, seed }
}
