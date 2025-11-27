import {
  Structure,
  StructureElement,
  StructureProperties,
  StructureQuery,
  type ResidueIndex,
} from 'molstar/lib/mol-model/structure'
import { atoms } from 'molstar/lib/mol-model/structure/query/queries/generators'
import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'
import {
  MultiStructureSelectionFromBundle,
  StructureSelectionFromBundle,
} from 'molstar/lib/mol-plugin-state/transforms/model'
import {
  ShapeRepresentation3D,
  StructureRepresentation3D,
} from 'molstar/lib/mol-plugin-state/transforms/representation'
import type { PluginContext } from 'molstar/lib/mol-plugin/context'
import type { StateObjectSelector } from 'molstar/lib/mol-state'

import type {
  StructureInteractionElement,
  StructureInteractions,
} from 'molstar/lib/extensions/interactions/model'

import {
  ComputeContacts,
  InteractionsShape,
} from 'molstar/lib/extensions/interactions/transforms'

import {
  IonicProvider,
  PiStackingProvider,
  CationPiProvider,
} from 'molstar/lib/mol-model-props/computed/interactions/charged'
import { HalogenBondsProvider } from 'molstar/lib/mol-model-props/computed/interactions/halogen-bonds'
import {
  HydrogenBondsProvider,
  WeakHydrogenBondsProvider,
} from 'molstar/lib/mol-model-props/computed/interactions/hydrogen-bonds'
import { HydrophobicProvider } from 'molstar/lib/mol-model-props/computed/interactions/hydrophobic'
import { MetalCoordinationProvider } from 'molstar/lib/mol-model-props/computed/interactions/metal'
import { ParamDefinition as PD } from 'molstar/lib/mol-util/param-definition'

/**
 *  Methods are heavily copied from molstar's Interaction extension & example.
 *
 * - `src/examples/interactions/index.tsx`
 * - `src/extensions/interactions/transforms.ts`
 */
const DefaultValues = {
  ionic: PD.getDefaultValues(IonicProvider.params),
  piStacking: PD.getDefaultValues(PiStackingProvider.params),
  cationPi: PD.getDefaultValues(CationPiProvider.params),
  halogenBonds: PD.getDefaultValues(HalogenBondsProvider.params),
  hydrogenBonds: PD.getDefaultValues(HydrogenBondsProvider.params),
  weakHydrogenBonds: PD.getDefaultValues(WeakHydrogenBondsProvider.params),
  hydrophobic: PD.getDefaultValues(HydrophobicProvider.params),
  metalCoordination: PD.getDefaultValues(MetalCoordinationProvider.params),
} as const

/**
 * Create interaction representation between two structures
 *
 * @param p
 * @param structures
 * @returns
 */
export async function createInteraction(
  p: PluginContext,
  structures: StateObjectSelector<PluginStateObject.Molecule.Structure>[],
) {
  const update = p.build()

  const structure = update.toRoot().apply(
    MultiStructureSelectionFromBundle,
    {
      selections: structures.map((s) => ({
        key: s.ref + 'interaction',
        ref: s.ref,
        bundle: StructureElement.Schema.toBundle(s.data!, {}),
      })),
    },
    { dependsOn: structures.map((s) => s.ref) },
  )

  // src/mol-model-props/computed/interactions/interactions.ts:189
  // export async function computeInteractions(ctx: CustomProperty.Context, structure: Structure, props: Partial<InteractionsProps>, options?: ComputeInterctionsOptions): Promise<Interactions> {
  //   const p = { ...PD.getDefaultValues(InteractionsParams), ...props };
  const interactionsRef = structure.apply(ComputeContacts, {
    interactions: {
      providers: {
        ionic: { name: 'on', params: DefaultValues.ionic },
        piStacking: { name: 'on', params: DefaultValues.piStacking },
        cationPi: { name: 'on', params: DefaultValues.cationPi },
        halogenBonds: { name: 'on', params: DefaultValues.halogenBonds },
        hydrogenBonds: { name: 'on', params: DefaultValues.hydrogenBonds },
        // weakHydrogenBonds: {
        //   name: 'on',
        //   params: DefaultValues.weakHydrogenBonds,
        // },
        // hydrophobic: { name: 'on', params: DefaultValues.hydrophobic },
        metalCoordination: {
          name: 'on',
          params: DefaultValues.metalCoordination,
        },
      },
    },
  })
  interactionsRef.apply(InteractionsShape).apply(ShapeRepresentation3D)
  await update.commit()

  return { structure, interactionsRef }
}

/**
 * Display interaction participants
 *
 *
 * @param plugin
 * @param interactions
 * @param structures - Structures include receptor and ligand (all).
 *                     Different from original molstar's interaction example.
 *                     To make sure represent binding site work properly whether they have ball-and-stick representation or not.
 * @returns
 */
export async function createBindingSiteRepresentation(
  plugin: PluginContext,
  interactions: StructureInteractions[],
  structures: Map<string, Structure>,
) {
  const contactBundles = getBindingSiteBundles(
    interactions.flatMap((e) => e.elements),
    structures,
  )
  const update = plugin.build()

  const bindingSiteSelections = []

  for (const [ref, bundle] of contactBundles) {
    const bindingSiteSelection = update
      .to(ref)
      .apply(StructureSelectionFromBundle, { bundle, label: 'Binding Site' })

    bindingSiteSelection.apply(StructureRepresentation3D, {
      type: { name: 'ball-and-stick', params: { sizeFactor: 0.2 } },
      colorTheme: {
        name: 'element-symbol',
        params: { carbonColor: { name: 'element-symbol', params: {} } },
      },
    })

    bindingSiteSelections.push(bindingSiteSelection)
  }

  await update.commit()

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
