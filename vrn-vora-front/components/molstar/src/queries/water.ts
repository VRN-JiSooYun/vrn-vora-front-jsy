import { water } from 'molstar/lib/mol-model/structure/query/queries/internal'
import {
  StructureSelectionCategory,
  StructureSelectionQuery,
} from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { MolScriptBuilder as MS } from 'molstar/lib/mol-script/language/builder'

//  groups.push(MS.struct.generator.atomGroups({
//    'chain-test': MS.core.rel.eq([MolScriptBuilder.struct.atomProperty.macromolecular.auth_asym_id(), chain[0]]),
//    'residue-test': MS.core.rel.inRange([MolScriptBuilder.struct.atomProperty.macromolecular.label_seq_id(), chain[1], chain[2]])
//  }));

function waterWithChain(chain: string) {
  const label = 'Water with Chain ' + chain

  const chainExp = MS.core.rel.eq([MS.ammp('auth_asym_id'), chain])
  const waterExp = MS.struct.modifier.union([
    MS.struct.generator.atomGroups({
      'entity-test': MS.core.rel.eq([MS.ammp('entityType'), 'water']),
    }),
  ])
  const expression = MS.struct.modifier.intersectBy([waterExp, chainExp])

  const props = { category: StructureSelectionCategory.Type }

  return StructureSelectionQuery(label, expression, props)
}
