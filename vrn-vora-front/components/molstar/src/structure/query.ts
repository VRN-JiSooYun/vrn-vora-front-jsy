import {
  ElementSymbolQuery,
  StructureSelectionCategory,
  StructureSelectionQueries,
  StructureSelectionQuery,
} from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { MolScriptBuilder as MS } from 'molstar/lib/mol-script/language/builder'
import { specificChain, specificChains } from './chain'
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

export function inChains(chains: string[]) {
  const uniqChains = Array.from(new Set(chains))
  const label = `Chains ${uniqChains.length}`
  if (uniqChains.length === 0) {
    return inChain('__empty__')
  }
  const expression = MS.struct.generator.atomGroups({
    'chain-test': specificChains(uniqChains),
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
    'chain-test': MS.core.rel.eq([
      MS.struct.atomProperty.macromolecular.auth_asym_id(),
      residue.chain,
    ]),
    'residue-test': MS.core.rel.eq([
      MS.struct.atomProperty.macromolecular.auth_seq_id(),
      residue.authSeqId, // IMPORTANT
    ]),
  })

  const props = { category: StructureSelectionCategory.Type }

  return StructureSelectionQuery(label, expression, props)
}

export function inChainResidues(chain: string, authSeqIds: number[]) {
  const sortedIds = Array.from(new Set(authSeqIds)).sort((a, b) => a - b)
  const min = sortedIds.at(0)
  const max = sortedIds.at(-1)
  const label =
    min == null || max == null
      ? `Chain ${chain}`
      : `Chain ${chain} residues ${min}-${max}`

  const expression = MS.struct.generator.atomGroups({
    'chain-test': specificChain(chain),
    'residue-test': MS.core.set.has([
      MS.set(...sortedIds),
      MS.struct.atomProperty.macromolecular.auth_seq_id(),
    ]),
  })

  const props = { category: StructureSelectionCategory.Type }
  return StructureSelectionQuery(label, expression, props)
}

export function inMultiChainResidues(
  residuesByChain: ReadonlyMap<string, readonly number[]>,
) {
  const entries = Array.from(residuesByChain.entries())
    .map(
      ([chain, authSeqIds]) =>
        [chain, Array.from(new Set(authSeqIds)).sort((a, b) => a - b)] as const,
    )
    .filter(([, authSeqIds]) => authSeqIds.length > 0)

  const label = `Selected residues (${entries.length} chains)`

  if (entries.length === 0) {
    return inChain('__empty__')
  }

  const expressions = entries.map(([chain, authSeqIds]) =>
    MS.struct.generator.atomGroups({
      'chain-test': specificChain(chain),
      'residue-test': MS.core.set.has([
        MS.set(...authSeqIds),
        MS.struct.atomProperty.macromolecular.auth_seq_id(),
      ]),
    }),
  )

  const expression =
    expressions.length === 1
      ? expressions[0]!
      : MS.struct.combinator.merge(expressions)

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

  // // 4. [핵심] 비극성 수소 + 그와 연결된 원자(Elem) 포함하기
  // // 이것이 "H-Elem 결합"을 선택하는 논리적 표현입니다.
  // // src/mol-model/structure/query/queries/modifiers.ts
  // const nonPolarBonds = MS.struct.modifier.includeConnected({
  //   0: nonPolarHydrogens, // 기준: 비극성 수소들
  //   'layer-count': 0, // 연결 깊이: 바로 옆에 붙은 원자 1개까지만 확장
  //   'as-whole-residues': false, // 중요: 잔기 전체(Whole Residue)가 아니라, 연결된 '원자'만 가져옴
  // })

  // 5. 최종 사용을 위해 하나로 묶기 (UI나 Representation에 넘길 때)
  const finalQuery = MS.struct.modifier.union([nonPolarHydrogens])

  return StructureSelectionQuery('NonPolarHydrogen', finalQuery)
})()

export const VoraStructureSelectionQueries = {
  ProteinNucleic: ProteinNucleicSelectionQuery,
  Carbon: CarbonSelectionQuery,
  NonPolarHydrogen: NonPolarHydrogenSelectionQuery,
} as const
