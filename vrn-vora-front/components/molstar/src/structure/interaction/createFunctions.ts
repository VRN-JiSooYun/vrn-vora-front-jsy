import {
  Structure,
  StructureElement,
  StructureProperties,
  StructureQuery,
  type ResidueIndex,
} from 'molstar/lib/mol-model/structure'
import { atoms } from 'molstar/lib/mol-model/structure/query/queries/generators'
import {
  MultiStructureSelectionFromBundle,
  StructureSelectionFromBundle,
} from 'molstar/lib/mol-plugin-state/transforms/model'
import {
  ShapeRepresentation3D,
  StructureRepresentation3D,
} from 'molstar/lib/mol-plugin-state/transforms/representation'
import type { StateBuilder } from 'molstar/lib/mol-state'

import type {
  StructureInteractionElement,
  StructureInteractions,
} from 'molstar/lib/extensions/interactions/model'

import {
  ComputeContacts,
  InteractionsShape,
} from 'molstar/lib/extensions/interactions/transforms'
import type { Bundle } from 'molstar/lib/mol-model/structure/structure/element/bundle'
import { ReprProps } from '../entities/VoraResidue'
import { VoraInteractionProviders, VoraInteractionsShapeParams } from './Params'

// const VoraInteractionsShapeParams =
/**
 * Create interaction representation between two structures
 *
 * @param update
 * @param structures
 * @returns
 */
export function createInteraction(
  update: StateBuilder.Root,
  selections: { key: string; ref: string; bundle: Bundle }[],
) {
  const structure = update
    .toRoot()
    .apply(
      MultiStructureSelectionFromBundle,
      { selections },
      { dependsOn: selections.map((s) => s.ref) },
    )

  // src/mol-model-props/computed/interactions/interactions.ts:189
  // export async function computeInteractions(ctx: CustomProperty.Context, structure: Structure, props: Partial<InteractionsProps>, options?: ComputeInterctionsOptions): Promise<Interactions> {
  //   const p = { ...PD.getDefaultValues(InteractionsParams), ...props };
  const interactionsRef = structure.apply(ComputeContacts, {
    interactions: { providers: VoraInteractionProviders },
  })
  interactionsRef
    // params for InteractionsShape -> src/extensions/interactions/visuals.ts
    .apply(InteractionsShape, VoraInteractionsShapeParams)
    .apply(ShapeRepresentation3D)

  return { structure, interactionsRef, selections }
}

/**
 * Display interaction participants
 *
 *
 * @param update
 * @param interactions
 * @param structures - Structures include receptor and ligand (all).
 *                     Different from original molstar's interaction example.
 *                     To make sure represent binding site work properly whether they have ball-and-stick representation or not.
 * @returns
 */
export function createBindingSiteRepresentation(
  update: StateBuilder.Root,
  interactions: StructureInteractions[],
  structures: Map<string, Structure>,
) {
  const contactBundles = getBindingSiteBundles(
    interactions.flatMap((e) => e.elements),
    structures,
  )

  const bindingSiteSelections = []

  const BindingSiteReprParam = {
    type: {
      name: ReprProps.BallAndStick.type!,
      params: ReprProps.BallAndStick.typeParams,
    },
    colorTheme: {
      name: ReprProps.BallAndStick.color!,
      params: ReprProps.BallAndStick.colorParams,
    },
  } as const

  for (const [ref, bundle] of contactBundles) {
    const bindingSiteSelection = update
      .to(ref)
      .apply(StructureSelectionFromBundle, { bundle, label: 'Binding Site' })

    bindingSiteSelection.apply(StructureRepresentation3D, BindingSiteReprParam)

    bindingSiteSelections.push(bindingSiteSelection)
  }

  return bindingSiteSelections
}

function getBindingSiteBundles(
  interactions: StructureInteractionElement[],
  structures: Map<string, Structure>,
) {
  const residueIndices = new Map<string, Set<ResidueIndex>>()

  const loc = StructureElement.Location.create()
  const add = (ref: string, loci: StructureElement.Loci) => {
    if (!structures.has(ref)) return

    let set: Set<ResidueIndex>
    if (residueIndices.has(ref)) {
      set = residueIndices.get(ref)!
    } else {
      set = new Set<ResidueIndex>()
      residueIndices.set(ref, set)
    }
    StructureElement.Loci.forEachLocation(
      loci,
      (l) => {
        set.add(StructureProperties.residue.key(l))
      },
      loc,
    )
  }

  for (const e of interactions) {
    add(e.aStructureRef!, e.a)
    add(e.bStructureRef!, e.b)
  }

  const bundles: [ref: string, bundle: StructureElement.Bundle][] = []

  for (const [ref, indices] of Array.from(residueIndices.entries())) {
    if (indices.size === 0) continue

    const loci = StructureQuery.loci(
      atoms({
        residueTest: (e) =>
          indices.has(StructureProperties.residue.key(e.element)),
      }),
      structures.get(ref)!,
    )
    if (StructureElement.Loci.isEmpty(loci)) continue
    bundles.push([ref, StructureElement.Bundle.fromLoci(loci)])
  }

  return bundles
}

// Code block for basic interaction representation for one structure
//
// {
//   const update2 = p.build()
//   p.builders.structure.representation.buildRepresentation(
//     update2,
//     structure.selector.ref,
//     {
//       // @ts-expect-error sefij
//       type: 'interactions',
//       typeParams: {
//         includeParent: true,
//       },
//     },
//   )
//   await update2.commit()
// }
//
// We cannot use it directly because the return value of `MultipleStructureSelectionFromBundle`
// IS NOT STRUCTURE BUT **Selections**
// obj is
// {
//   data: Array(2)
//     - 0: {key: 'J9V2wTtVTYwYIWlwx0TG5Ainteraction', structureRef: 'J9V2wTtVTYwYIWlwx0TG5A', loci: {…}, groupId: ''}
//     - 1: {key: 'OmkZ7Zt-ptYqX5loCQ1Pqginteraction', structureRef: 'OmkZ7Zt-ptYqX5loCQ1Pqg', loci: {…}, groupId: ''}
//   description: "2 source(s), 2403 element(s) total"
//   id : "tsTcn8Cft3030XHoib7oZQ"
//   label : "Multi-selection"
//   tags : undefined
// }
