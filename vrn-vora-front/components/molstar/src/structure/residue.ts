import type { ElementIndex, Unit } from 'molstar/lib/mol-model/structure'
import type { Component, Residue, Element } from '../types'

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
        lAtomId: model.atomicHierarchy.atoms.label_atom_id.value(eIdx),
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

        const elements: Element[] = elems
          .sort((a, b) => a.eIdx - b.eIdx)
          .map((e) => ({
            index: e.eIdx,
            labelAtomId: e.lAtomId,
          }))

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
