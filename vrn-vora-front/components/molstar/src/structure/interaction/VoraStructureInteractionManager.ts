import { StructureElement } from 'molstar/lib/mol-model/structure'
import type { VoraMolstar } from '../../VoraMolstar'
import {
  createBindingSiteRepresentation,
  createInteraction,
} from './createFunctions'
import type { StateBuilder } from 'molstar/lib/mol-state'

export class VoraStructureInteractionManager {
  readonly vm: VoraMolstar

  interactions: { dispose: (update: StateBuilder.Root) => void }[] = []

  get #plugin() {
    return this.vm.plugin
  }

  constructor(vm: VoraMolstar) {
    this.vm = vm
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
          update.delete(structure.selector)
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
