import {
  StructureSelectionQuery,
  StructureSelectionCategory,
} from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { MolScriptBuilder as MS } from 'molstar/lib/mol-script/language/builder'
import { SetUtils } from 'molstar/lib/mol-util/set'
import {
  PolymerNames,
  CommonProteinCaps,
} from 'molstar/lib/mol-model/structure/model/types'
import { specificChain } from '../../chain'

/**
 * this is to get non-polymer and peptide terminus components in polymer entities,
 * - non-polymer, e.g. PXZ in 4HIV or generally ACE
 * - carboxy terminus, e.g. FC0 in 4BP9, or ETA in 6DDE
 * - amino terminus, e.g. ARF in 3K4V, or 4MM in 3EGV
 */
const _nonPolymerResidueTest = MS.core.str.match([
  MS.re('non-polymer|(amino|carboxy) terminus|peptide-like', 'i'),
  MS.ammp('chemCompType'),
])

export function ligandWithChain(chain: string) {
  const label = 'Ligand with Chain ' + chain

  // mol-plugin-state/helpers/structure-selection-query.ts#L322
  const expression = MS.struct.modifier.union([
    MS.struct.modifier.exceptBy({
      0: MS.struct.modifier.union([
        MS.struct.combinator.merge([
          MS.struct.modifier.union([
            MS.struct.generator.atomGroups({
              'entity-test': MS.core.logic.and([
                MS.core.logic.or([
                  MS.core.rel.eq([MS.ammp('entityType'), 'non-polymer']),
                  MS.core.rel.neq([MS.ammp('entityPrdId'), '']),
                ]),
                MS.core.logic.not([
                  MS.core.str.match([
                    MS.re('(oligosaccharide|lipid|ion)', 'i'),
                    MS.ammp('entitySubtype'),
                  ]),
                ]),
              ]),
              'chain-test': MS.core.logic.and([
                MS.core.rel.eq([MS.ammp('objectPrimitive'), 'atomistic']),
                specificChain(chain), // this part is changed from the original nucleic query
              ]),
              'residue-test': MS.core.logic.not([
                MS.core.str.match([
                  MS.re('saccharide', 'i'),
                  MS.ammp('chemCompType'),
                ]),
              ]),
            }),
          ]),
          MS.struct.modifier.union([
            MS.struct.generator.atomGroups({
              'entity-test': MS.core.rel.eq([MS.ammp('entityType'), 'polymer']),
              'chain-test': MS.core.logic.and([
                MS.core.rel.eq([MS.ammp('objectPrimitive'), 'atomistic']),
                specificChain(chain), // this part is changed from the original nucleic query
              ]),
              'residue-test': _nonPolymerResidueTest,
            }),
          ]),
        ]),
      ]),
      by: MS.struct.combinator.merge([
        MS.struct.modifier.union([
          MS.struct.generator.atomGroups({
            'entity-test': MS.core.rel.eq([MS.ammp('entityType'), 'polymer']),
            'chain-test': MS.core.rel.eq([
              MS.ammp('objectPrimitive'),
              'atomistic',
            ]),
            'residue-test': MS.core.set.has([
              MS.set(...SetUtils.toArray(PolymerNames)),
              MS.ammp('label_comp_id'),
            ]),
          }),
        ]),
        MS.struct.generator.atomGroups({
          'chain-test': MS.core.rel.eq([
            MS.ammp('objectPrimitive'),
            'atomistic',
          ]),
          'residue-test': MS.core.set.has([
            MS.set(...SetUtils.toArray(CommonProteinCaps)),
            MS.ammp('label_comp_id'),
          ]),
        }),
      ]),
    }),
  ])

  const props = { category: StructureSelectionCategory.Type }

  return StructureSelectionQuery(label, expression, props)
}
