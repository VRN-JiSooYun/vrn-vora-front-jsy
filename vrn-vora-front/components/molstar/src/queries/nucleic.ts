import {
  StructureSelectionCategory,
  StructureSelectionQuery,
} from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { MolScriptBuilder as MS } from 'molstar/lib/mol-script/language/builder'

const _nucleiEntityTest = MS.core.logic.and([
  MS.core.rel.eq([MS.ammp('entityType'), 'polymer']),
  MS.core.str.match([
    MS.re('(nucleotide|peptide nucleic acid)', 'i'),
    MS.ammp('entitySubtype'),
  ]),
])

const nucleic = StructureSelectionQuery(
  'Nucleic',
  MS.struct.modifier.union([
    MS.struct.generator.atomGroups({ 'entity-test': _nucleiEntityTest }),
  ]),
  { category: StructureSelectionCategory.Type },
)
