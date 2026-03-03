import { Structure, StructureElement } from 'molstar/lib/mol-model/structure'
import type { VoraMolstar } from '../../VoraMolstar'
import {
  createBindingSiteRepresentation,
  createInteraction,
} from './createFunctions'
import type { StateBuilder } from 'molstar/lib/mol-state'
import { BehaviorSubject } from 'rxjs'

export class VoraStructureInteractionManager {
  readonly vm: VoraMolstar

  readonly enabled = new BehaviorSubject<boolean>(false)

  interactions: { dispose: (update: StateBuilder.Root) => void }[] = []

  get #plugin() {
    return this.vm.plugin
  }

  constructor(vm: VoraMolstar) {
    this.vm = vm
  }

  #getSelectedModelIds() {
    const ids = new Set<string>()
    for (const entry of this.#plugin.managers.structure.selection.entries.values()) {
      const modelId = entry.structure?.model?.id
      if (modelId != null) ids.add(String(modelId))
    }
    return ids
  }

  #resolveInteractionModels() {
    const visibleModels = this.vm.managers.structure.entries
      .flatMap((e) => e.models)
      .filter((m) => m.modelVisible)

    if (visibleModels.length <= 1) return visibleModels

    const selectedModelIds = this.#getSelectedModelIds()
    const compareMode = selectedModelIds.size >= 2
    const keepGlobalInCompareMode =
      this.vm.managers.structure.interactionKeepGlobalInCompareMode.value

    if (compareMode && keepGlobalInCompareMode) return visibleModels

    if (selectedModelIds.size > 0) {
      return visibleModels.filter((m) =>
        selectedModelIds.has(String(m.model.data?.id)),
      )
    }

    // Fallback: no active selection in multi-model scene.
    // Limit default interaction scope to the latest visible model.
    return visibleModels.slice(-1)
  }

  async showIncludedLigandsInteractions() {
    const ins = this.#resolveInteractionModels()
      .map((m) => {
        const ligand = m.ligand.component?.data

        if (ligand) {
          const ligandLoci = StructureElement.Loci.remap(
            Structure.toStructureElementLoci(ligand),
            m.structure.data!,
          )

          const allLoci = Structure.toStructureElementLoci(m.structure.data!)
          const othersLoci = StructureElement.Loci.subtract(allLoci, ligandLoci)

          return {
            ligandLoci,
            othersLoci,
          }
        } else {
          const ligandLoci = null
          const othersLoci = Structure.toStructureElementLoci(m.structure.data!)

          return {
            ligandLoci,
            othersLoci,
          }
        }
      })

    const ligandLocis = ins.map((i) => i.ligandLoci).filter((l) => l != null)
    const othersLocis = ins.map((i) => i.othersLoci)

    for (const ligandLoci of ligandLocis) {
      await this.createNonCovalentInteractions(ligandLoci, othersLocis)
    }
  }

  async createNonCovalentInteractions(
    from: StructureElement.Loci,
    targets: StructureElement.Loci[],
  ) {
    const toSelection = (loci: StructureElement.Loci) => {
      const originStructure = this.#plugin.helpers.substructureParent.get(
        loci.structure,
      )

      if (originStructure?.obj?.data == null) return null

      const remapped = StructureElement.Loci.remap(
        loci,
        originStructure.obj.data,
      )
      const bundle = StructureElement.Bundle.fromLoci(remapped)

      return {
        ref: originStructure.transform.ref,
        bundle,
        structure: originStructure.obj.data,
      }
    }

    const fromBundle = toSelection(from)
    if (fromBundle == null) return

    const targetBundles = targets.map(toSelection).filter((t) => t != null)
    if (targetBundles.length === 0) return

    const interactionUpdate = this.#plugin.build()

    const interactionResults = targetBundles.map((target) =>
      createInteraction(interactionUpdate, [
        { key: 'a', ...fromBundle },
        { key: 'b', ...target },
      ]),
    )

    await interactionUpdate.commit()

    const bindingSiteUpdate = this.#plugin.build()

    const bindingSiteResults = interactionResults.map(
      ({ structure, interactionsRef }, i) => {
        const target = targetBundles[i]!

        const bindingSiteSelections = createBindingSiteRepresentation(
          bindingSiteUpdate,
          [interactionsRef.selector.data!.interactions!],
          new Map([
            [fromBundle.ref, fromBundle.structure],
            [target.ref, target.structure],
          ]),
        )

        const dispose = async (update: StateBuilder.Root) => {
          // remove interaction structure (dashed lines)
          update.delete(structure.selector)

          // remove binding site selections (ball-and-stick)
          for (const b of bindingSiteSelections) update.delete(b.selector)
        }

        return {
          structure,
          interactionsRef,
          bindingSiteSelections,
          dispose,
        }
      },
    )

    await bindingSiteUpdate.commit()

    this.interactions.push(...bindingSiteResults)

    return bindingSiteResults
  }

  async clearInteractions() {
    const update = this.#plugin.build()
    for (const interaction of this.interactions) {
      interaction.dispose(update)
    }
    this.interactions = []
    await update.commit()
  }
}
