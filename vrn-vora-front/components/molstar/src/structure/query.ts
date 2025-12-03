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
  // 교집합
  Intersect: (a: StructureSelectionQuery, b: StructureSelectionQuery) =>
    StructureSelectionQuery(
      `(${a.label} AND ${b.label})`,
      MS.struct.modifier.intersectBy({ 0: a.expression, by: b.expression }),
    ),

  // 합집합
  Union: (a: StructureSelectionQuery, b: StructureSelectionQuery) =>
    StructureSelectionQuery(
      `(${a.label} OR ${b.label})`,
      MS.struct.combinator.merge([a.expression, b.expression]),
    ),

  // 차집합
  ExceptBy: (a: StructureSelectionQuery, b: StructureSelectionQuery) =>
    StructureSelectionQuery(
      `(${a.label} NOT ${b.label})`,
      MS.struct.modifier.exceptBy({ 0: a.expression, by: b.expression }),
    ),
} as const

const ProteinNucleicSelectionQuery = VoraSSQOperators.Union(
  StructureSelectionQueries.protein,
  StructureSelectionQueries.nucleic,
)

// Check Mol* AtomicTypes
// src/mol-model/structure/model/properties/atomic/types.ts

const CarbonSelectionQuery = ElementSymbolQuery(
  [['C'], 'Carbon'],
  'Element Symbol',
  0,
)

const NonPolarHydrogenSelectionQuery = (function () {
  // !!!!!!!!!!!!!!!!!!!IMPORTANT!!!!!!!!!!!!!!!!!!!
  //
  // NOTE: Unlike standard queries (e.g., ElementSymbolQuery), do not wrap this in `MS.struct.modifier.union`.
  // We need atom-level granularity so `isConnectedTo` can filter each hydrogen individually.
  // Using `union` merges them into a single set, causing the filter to select *all* hydrogens
  // if *any* single one is connected (all-or-nothing behavior).
  //
  // if using `union`, the result -> [{ h1, h2, ..., h1000 }] -> all-or-nothing
  // if not using `union`, the result -> [h1], [h2], ..., [h1000] -> good
  //
  const allHydrogens = MS.struct.generator.atomGroups({
    'atom-test': MS.core.set.has([MS.set('H'), MS.acp('elementSymbol')]),
  })

  const polarHydrogens = MS.struct.filter.isConnectedTo({
    0: allHydrogens,
    target: MS.struct.generator.atomGroups({
      'atom-test': MS.core.set.has([
        MS.set(MS.es('N'), MS.es('O'), MS.es('S'), MS.es('SE')),
        MS.acp('elementSymbol'),
      ]),
    }),
  })

  // 3. 비극성 수소 (차집합)
  const nonPolarHydrogens = MS.struct.modifier.exceptBy({
    0: allHydrogens,
    by: polarHydrogens,
  })

  return StructureSelectionQuery('NonPolarHydrogen', nonPolarHydrogens)
})()

export const VoraStructureSelectionQueries = {
  ProteinNucleic: ProteinNucleicSelectionQuery,
  Carbon: CarbonSelectionQuery,
  NonPolarHydrogen: NonPolarHydrogenSelectionQuery,
} as const
