import {
  StructureSelectionCategory,
  StructureSelectionQuery,
} from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { MolScriptBuilder as MS } from 'molstar/lib/mol-script/language/builder'
import { specificChain } from '../../chain'
import type { Residue } from '../../../types'

const _proteinEntityTest = MS.core.logic.and([
  MS.core.rel.eq([MS.ammp('entityType'), 'polymer']),
  MS.core.str.match([
    MS.re('(polypeptide|cyclic-pseudo-peptide|peptide-like)', 'i'),
    MS.ammp('entitySubtype'),
  ]),
])

export function proteinWithChain(chain: string) {
  const label = 'Protein with Chain ' + chain

  // mol-plugin-state/helpers/structure-selection-query.ts#L238
  const expression = MS.struct.modifier.union([
    MS.struct.generator.atomGroups({
      'entity-test': _proteinEntityTest,
      'chain-test': specificChain(chain), // this part is changed from the original protein query
    }),
  ])

  const props = { category: StructureSelectionCategory.Type }

  return StructureSelectionQuery(label, expression, props)
}

export function proteinResidue(residue: Residue) {
  const label = `${residue.chain} ${residue.labelCompId} ${residue.authSeqId}`

  const expression = MS.struct.generator.atomGroups({
    'residue-test': MS.core.rel.eq([
      MS.struct.atomProperty.macromolecular.auth_seq_id(),
      residue.authSeqId,
    ]),
  })

  const props = { category: StructureSelectionCategory.Type }

  return StructureSelectionQuery(label, expression, props)
}
