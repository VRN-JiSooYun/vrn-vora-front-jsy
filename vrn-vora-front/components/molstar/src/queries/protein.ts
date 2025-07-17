import {
  StructureSelectionCategory,
  StructureSelectionQuery,
} from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { MolScriptBuilder as MS } from 'molstar/lib/mol-script/language/builder'
import { ChainTestExpression } from './chain'

const _proteinEntityTest = MS.core.logic.and([
  MS.core.rel.eq([MS.ammp('entityType'), 'polymer']),
  MS.core.str.match([
    MS.re('(polypeptide|cyclic-pseudo-peptide|peptide-like)', 'i'),
    MS.ammp('entitySubtype'),
  ]),
])

export function proteinWithChain(chain: string) {
  const label = 'Protein'

  const expression = MS.struct.modifier.union([
    MS.struct.generator.atomGroups({
      'entity-test': _proteinEntityTest,
      'chain-test': ChainTestExpression(chain),
    }),
  ])

  const props = { category: StructureSelectionCategory.Type }

  return StructureSelectionQuery(label, expression, props)
}

// function successCase1() {
//   const proteinExp = MS.struct.modifier.union([
//     MS.struct.generator.atomGroups({
//       'chain-test': MS.core.rel.eq([
//         MS.struct.atomProperty.macromolecular.auth_asym_id(),
//         chain,
//       ]),
//       'entity-test': _proteinEntityTest,
//     }),
//   ])
// }
