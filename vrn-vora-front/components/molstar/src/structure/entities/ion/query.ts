import {
  StructureSelectionCategory,
  StructureSelectionQuery,
} from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { MolScriptBuilder as MS } from 'molstar/lib/mol-script/language/builder'
import { specificChain } from '../../chain'

export function ionWithChain(chain: string) {
  const label = 'Ion with Chain ' + chain

  // mol-plugin-state/helpers/structure-selection-query.ts#L282
  const expression = MS.struct.modifier.union([
    MS.struct.generator.atomGroups({
      'entity-test': MS.core.rel.eq([MS.ammp('entitySubtype'), 'ion']),
      'chain-test': specificChain(chain), // this part is changed from the original ion query
    }),
  ])

  const props = { category: StructureSelectionCategory.Type }

  return StructureSelectionQuery(label, expression, props)
}
