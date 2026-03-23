import type { VoraModel } from './entities/VoraModel'
import type { VoraResidue } from './entities/VoraResidue'

type TargetResidueScope = 'all' | 'selected-only' | 'selected-or-all'
type TargetResidueEntityType =
  | 'protein'
  | 'nucleic'
  | 'ligand'
  | 'lipid'
  | 'ion'
  | 'water'

type TargetResiduesOptions = {
  scope?: TargetResidueScope
  entityTypes?: readonly TargetResidueEntityType[]
}

const DefaultTargetResidueEntityTypes = [
  'protein',
  'nucleic',
  'ligand',
  'lipid',
  'ion',
  'water',
] as const satisfies readonly TargetResidueEntityType[]

export function collectTargetResidues(
  models: Iterable<VoraModel>,
  anySelection: boolean,
  options: TargetResiduesOptions = {},
) {
  const scope = options.scope ?? 'selected-or-all'
  const targetTypes = new Set(
    options.entityTypes ?? DefaultTargetResidueEntityTypes,
  )
  const filterSelected =
    scope === 'selected-only' || (scope === 'selected-or-all' && anySelection)

  const residues: VoraResidue[] = []

  for (const model of models) {
    for (const entity of model.allEntities) {
      if (!targetTypes.has(entity.type as TargetResidueEntityType)) {
        continue
      }

      collectEntityResidues(residues, entity, filterSelected)
    }
  }

  return residues
}

function collectEntityResidues(
  target: VoraResidue[],
  entity: {
    chains: Map<string, { residues: VoraResidue[] }>
  },
  filterSelected: boolean,
) {
  for (const chain of entity.chains.values()) {
    for (const residue of chain.residues) {
      if (filterSelected && residue.selection.state === 'none') continue
      target.push(residue)
    }
  }
}

export type {
  TargetResiduesOptions,
  TargetResidueEntityType,
  TargetResidueScope,
}
