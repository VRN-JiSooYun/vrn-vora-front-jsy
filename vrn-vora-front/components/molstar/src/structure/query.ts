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

const HydrogenSelectionQuery = ElementSymbolQuery(
  [['H'], 'Hydrogen'],
  'Element Symbol',
  0,
)

// Union of 질소(Nitrogen), 산소(Oxygen), 황(Sulfur), 셀레늄(Selenium), 플루오린(Fluorine), 염소(Chlorine)
const NitrogenOxygenSulfurSelectionQuery = ElementSymbolQuery(
  [['N', 'O', 'S', 'SE', 'F', 'CL'], 'NitrogenOxygenSulfurSelenium'],
  'Element Symbol',
  0,
)

// 극성 수소
const PolarHydrogen = StructureSelectionQuery(
  'PolarHydrogen',
  MS.struct.filter.isConnectedTo({
    0: HydrogenSelectionQuery.expression,
    target: NitrogenOxygenSulfurSelectionQuery.expression,
  }),
)

// 비극성 수소: (전체 수소 - 극성 수소)
const NonPolarHydrogenSelectionQuery = VoraSSQOperators.ExceptBy(
  HydrogenSelectionQuery,
  PolarHydrogen,
)

// const NonPolarHydrogensSelectionQuery =
// MS.struct.modifier.exceptBy({
//   0: HydrogenSelectionQuery.expression, // 기준: 전체 수소
//   by: PolarHydrogen.expression, // 뺄 것: 극성 수소
// })

export const VoraStructureSelectionQueries = {
  ProteinNucleic: ProteinNucleicSelectionQuery,
  Carbon: CarbonSelectionQuery,
  NonPolarHydrogen: NonPolarHydrogenSelectionQuery,
} as const
