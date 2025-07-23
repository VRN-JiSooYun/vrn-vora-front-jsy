import {
  StructureSelectionQuery,
  StructureSelectionCategory,
} from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { MolScriptBuilder as MS } from 'molstar/lib/mol-script/language/builder'
import { specificChain } from '../../chain'

export function lipidWithChain(chain: string) {
  const label = 'Lipid with Chain ' + chain

  // mol-plugin-state/helpers/structure-selection-query.ts#L288
  const expression = MS.struct.modifier.union([
    MS.struct.generator.atomGroups({
      'entity-test': MS.core.rel.eq([MS.ammp('entitySubtype'), 'lipid']),
      'chain-test': specificChain(chain), // this part is changed from the original lipid query
    }),
  ])

  const props = { category: StructureSelectionCategory.Type }

  return StructureSelectionQuery(label, expression, props)
}
