import {
  StructureSelectionCategory,
  StructureSelectionQuery,
} from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { MolScriptBuilder as MS } from 'molstar/lib/mol-script/language/builder'
import { specificChain } from '../../chain'

export function waterWithChain(chain: string) {
  const label = 'Water with Chain ' + chain

  // mol-plugin-state/helpers/structure-selection-query.ts#L276
  const expression = MS.struct.modifier.union([
    MS.struct.generator.atomGroups({
      'entity-test': MS.core.rel.eq([MS.ammp('entityType'), 'water']),
      'chain-test': specificChain(chain), // this part is changed from the original water query
    }),
  ])

  const props = { category: StructureSelectionCategory.Type }

  return StructureSelectionQuery(label, expression, props)
}
