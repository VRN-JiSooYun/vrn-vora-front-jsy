import type { Data, Trajectory } from '../types'
import type { VoraMolstar } from '../VoraMolstar'
import { Subject, type Subscription } from 'rxjs'
import { PluginCommands } from 'molstar/lib/mol-plugin/commands'

import type { Color } from 'molstar/lib/mol-util/color'
import { VoraModel } from './entities/VoraModel'

type SupportedStructureChemicalFormat = 'mmcif' | 'pdb' | 'sdf'

export class VoraStructureEntry {
  static async create(
    vm: VoraMolstar,
    data: Data,
    format: SupportedStructureChemicalFormat,
    color: Color,
  ) {
    const entry = new VoraStructureEntry(vm, data, format, color)
    await entry.#initializeModels()
    entry.#subscribeEvents()
    return entry
  }
  #vm: VoraMolstar
  readonly data: Data
  readonly format: SupportedStructureChemicalFormat
  readonly color: Color

  readonly trajectory!: Trajectory

  readonly models: VoraModel[] = []

  readonly selection = {
    state: 'none' as 'none' | 'partial' | 'all',
  }

  readonly changed = new Subject()

  get firstModel() {
    return this.models[0]!
  }

  private constructor(
    vm: VoraMolstar,
    data: Data,
    format: SupportedStructureChemicalFormat,
    color: Color,
  ) {
    this.#vm = vm
    this.data = data
    this.format = format
    this.color = color
  }

  // get dataVisible() {
  //   return !this.data.cell?.state.isHidden
  // }

  // #snapshotForDataVisiblityToggle:
  //   | (readonly [ref: string, isHidden: boolean])[]
  //   | undefined = []
  // setDataVisiblity(visible: boolean) {
  //   const isHidden = !visible

  //   if (!!this.data.cell?.state.isHidden === isHidden) {
  //     // IGNORE CALL
  //     return
  //   }

  //   if (isHidden) {
  //     // become hidden, taking snapshot needed
  //     this.#snapshotForDataVisiblityToggle = this.#allEntities.flatMap(
  //       (entity) => {
  //         if (entity.component) {
  //           return entity.chains
  //             .values()
  //             .flatMap((chain) => chain.residues)
  //             .flatMap((residue) => residue.reprsentations.values())
  //             .map((repr) => [repr.ref, !!repr.cell?.state.isHidden] as const)
  //             .toArray()
  //         } else {
  //           return []
  //         }
  //       },
  //     )

  //     for (const [ref] of this.#snapshotForDataVisiblityToggle)
  //       this.#vm.plugin.state.data.updateCellState(ref, { isHidden: true })
  //   } else {
  //     // become visible, restoring snapshot needed
  //     if (this.#snapshotForDataVisiblityToggle)
  //       for (const [ref, isHidden] of this.#snapshotForDataVisiblityToggle)
  //         this.#vm.plugin.state.data.updateCellState(ref, { isHidden })
  //   }

  //   this.#vm.plugin.state.data.updateCellState(this.data!.cell!.transform.ref, {
  //     isHidden,
  //   })
  //   this.#vm.managers.structure.changed.next(null)
  // }

  // setSubtreeVisibility(visible: boolean) {
  //   this.#vm.cmd.setSubtreeVisibility(this.structure, visible)
  // }

  // toggleVisiblity() {
  //   this.#vm.cmd.toggleVisibility(this.data)
  // }

  // toggleCollapsed() {
  //   this.#vm.cmd.toggleCollapsed(this.structure)
  // }

  delete() {
    this.#vm.plugin.commands.dispatch(PluginCommands.State.RemoveObject, {
      state: this.#vm.plugin.state.data,
      ref: this.data.ref,
      removeParentGhosts: true,
    })
  }

  async #initializeModels() {
    const builder = this.#vm.plugin.builders.structure

    const trajectory = await builder.parseTrajectory(this.data, this.format)
    // @ts-expect-error Awaited initialized
    this.trajectory = trajectory

    const frameCount = trajectory.data!.frameCount

    for (let modelIndex = 0; modelIndex < frameCount; modelIndex++) {
      const model = await VoraModel.create(this.#vm, this, modelIndex)
      this.models.push(model)
    }

    // You must build representations after all models are created
    const reprs = this.#vm.plugin.build()
    for (const model of this.models) model.buildDefaultRepr(reprs)
    await reprs.commit()
  }
  #subscriptions = new Set<Subscription>()
  #subscribeEvents() {
    const events = this.#vm.plugin.state.events

    // const created$ = events.cell.created.subscribe((e) => {
    //   if (e.cell.transform.parent === this.structure.cell!.transform.parent) {
    //     // Handle cell creation related to this structure entry
    //     console.debug('Cell created:', e.cell)
    //   }
    // })
    // created event must be handled in the structure manager

    const updated$ = events.cell.stateUpdated.subscribe((e) => {
      switch (e.ref) {
        case this.data.ref:
          this.#vm.managers.structure.changed.next(null)
          this.changed.next(null)
          break
        case this.trajectory.ref:
          this.changed.next(null)
          break

        default:
          break
      }
    })

    // check this.data removed
    const removed$ = events.cell.removed.subscribe((e) => {
      if (e.ref === this.data.ref) {
        const index = this.#vm.managers.structure.entries.indexOf(this)
        if (index !== -1) {
          this.#vm.managers.structure.entries.splice(index, 1)
          this.#vm.managers.structure.changed.next(null)
        }

        this[Symbol.dispose]()
      }
    })

    // this.#subscriptions.add(created$)
    this.#subscriptions.add(updated$)
    this.#subscriptions.add(removed$)
  }

  _refreshSelection() {
    for (const model of this.models) model._refreshSelection()
  }

  [Symbol.dispose]() {
    this.#subscriptions.forEach((sub) => sub.unsubscribe())
    this.#subscriptions.clear()
    this.changed.complete()
  }
}
