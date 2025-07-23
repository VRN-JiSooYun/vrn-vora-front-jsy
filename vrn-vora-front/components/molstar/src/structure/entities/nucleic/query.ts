import {
  StructureSelectionCategory,
  StructureSelectionQuery,
} from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { MolScriptBuilder as MS } from 'molstar/lib/mol-script/language/builder'
import { specificChain } from '../../chain'

const _nucleiEntityTest = MS.core.logic.and([
  MS.core.rel.eq([MS.ammp('entityType'), 'polymer']),
  MS.core.str.match([
    MS.re('(nucleotide|peptide nucleic acid)', 'i'),
    MS.ammp('entitySubtype'),
  ]),
])

export function nucleicWithChain(chain: string) {
  const label = 'Nucleic with Chain ' + chain

  // mol-plugin-state/helpers/structure-selection-query.ts#L242
  const expression = MS.struct.modifier.union([
    MS.struct.generator.atomGroups({
      'entity-test': _nucleiEntityTest,
      'chain-test': specificChain(chain), // this part is changed from the original nucleic query
    }),
  ])

  const props = { category: StructureSelectionCategory.Type }

  return StructureSelectionQuery(label, expression, props)
}
