import {
  ElementSymbolQuery,
  StructureSelectionCategory,
  StructureSelectionQueries,
  StructureSelectionQuery,
} from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { MolScriptBuilder as MS } from 'molstar/lib/mol-script/language/builder'
import { specificChain } from './chain'
import type { Residue } from '../types'

/**
 * @param chain - auth_asym_id
 */
export function inChain(chain: string) {
  const label = 'Chain ' + chain

  const expression = MS.struct.generator.atomGroups({
    'chain-test': specificChain(chain),
  })

  const props = { category: StructureSelectionCategory.Type }

  return StructureSelectionQuery(label, expression, props)
}

/**
 * divide chain into residue by **auth_seq_id**
 */
export function inResidue(residue: Residue) {
  const label = `${residue.chain} ${residue.labelCompId} ${residue.authSeqId}`

  const expression = MS.struct.generator.atomGroups({
    'residue-test': MS.core.rel.eq([
      MS.struct.atomProperty.macromolecular.auth_seq_id(),
      residue.authSeqId, // IMPORTANT
    ]),
  })

  const props = { category: StructureSelectionCategory.Type }

  return StructureSelectionQuery(label, expression, props)
}

export const VoraSSQOperators = {
  Intersect: (a: StructureSelectionQuery, b: StructureSelectionQuery) =>
    StructureSelectionQuery(
      `(${a.label} AND ${b.label})`,
      MS.struct.modifier.intersectBy({ 0: a.expression, by: b.expression }),
    ),

  Union: (a: StructureSelectionQuery, b: StructureSelectionQuery) =>
    StructureSelectionQuery(
      `(${a.label} OR ${b.label})`,
      MS.struct.combinator.merge([a.expression, b.expression]),
    ),
} as const

export const VoraStructureSelectionQueries = {
  ProteinNucleic: VoraSSQOperators.Union(
    StructureSelectionQueries.protein,
    StructureSelectionQueries.nucleic,
  ),
  Carbon: ElementSymbolQuery([['C'], 'Carbon'], 'Element Symbol', 0),
} as const
