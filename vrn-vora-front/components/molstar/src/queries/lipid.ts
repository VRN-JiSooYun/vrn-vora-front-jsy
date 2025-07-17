import {
  StructureSelectionQuery,
  StructureSelectionCategory,
} from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { MolScriptBuilder as MS } from 'molstar/lib/mol-script/language/builder'

function lipidWithChain(chain: string) {
  const label = 'Lipid with Chain ' + chain

  const expression = MS.struct.modifier.union([
    MS.struct.generator.atomGroups({
      'entity-test': MS.core.rel.eq([MS.ammp('entitySubtype'), 'lipid']),
    }),
  ])

  const props = { category: StructureSelectionCategory.Type }

  return StructureSelectionQuery(label, expression, props)
}
