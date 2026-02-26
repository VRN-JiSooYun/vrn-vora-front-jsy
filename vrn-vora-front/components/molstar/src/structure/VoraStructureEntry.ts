import type { Data, Trajectory } from '../types'
import type { VoraMolstar } from '../VoraMolstar'
import { Subject, type Subscription } from 'rxjs'
import { PluginCommands } from 'molstar/lib/mol-plugin/commands'

import type { Color } from 'molstar/lib/mol-util/color'
import { VoraModel } from './entities/VoraModel'

type SupportedStructureChemicalFormat = 'mmcif' | 'pdb' | 'sdf'

export class VoraStructureEntry {
  static readonly #reprBuildPerf = {
    entriesInitialized: 0,
    modelsBuilt: 0,
    batchCommits: 0,
    totalDurationMs: 0,
  }

  static getReprBuildPerfStats() {
    return { ...VoraStructureEntry.#reprBuildPerf }
  }

  static resetReprBuildPerfStats() {
    VoraStructureEntry.#reprBuildPerf.entriesInitialized = 0
    VoraStructureEntry.#reprBuildPerf.modelsBuilt = 0
    VoraStructureEntry.#reprBuildPerf.batchCommits = 0
    VoraStructureEntry.#reprBuildPerf.totalDurationMs = 0
  }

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

  get label() {
    return this.data.obj?.label ?? 'ERROR'
  }
  get dataVisible() {
    return !this.data.cell?.state.isHidden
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

  delete() {
    this.#vm.plugin.commands.dispatch(PluginCommands.State.RemoveObject, {
      state: this.#vm.plugin.state.data,
      ref: this.data.ref,
      removeParentGhosts: true,
    })
  }

  get dataFile() {
    if (typeof this.data.data !== 'string')
      throw new Error('Data is not available as string')

    const fileFormat = this.format === 'mmcif' ? 'cif' : this.format
    const file = new File([this.data.data], this.label + '.' + fileFormat)
    return file
  }

  toggleCollapsed() {
    this.#vm.cmd.toggleCollapsed(this.data)
  }

  rename(name: string) {
    switch (true) {
      case name == null:
      case name.length === 0:
        return [false, 'Name cannot be empty'] as const

      case name === this.label:
        return [true, 'Same as current name'] as const

      case this.#vm.managers.structure.entries.some(
        (entry) => entry.label === name,
      ):
        return [false, 'Name already exists'] as const

      default:
        // change data label only, without specific Standard API
        this.data.obj!.label = name
        this.#vm.managers.structure.changed.next({ reason: 'ui' })
        return [true, 'Rename'] as const
    }
  }

  async #initializeModels() {
    const hasSchduler = 'scheduler' in window
    const startedAtMs = performance.now()
    const canvas3d = this.#vm.plugin.canvas3d

    const builder = this.#vm.plugin.builders.structure

    const trajectory = await builder.parseTrajectory(this.data, this.format)
    // @ts-expect-error Awaited initialized
    this.trajectory = trajectory

    const frameCount = trajectory.data!.frameCount

    for (let modelIndex = 0; modelIndex < frameCount; modelIndex++) {
      const model = await VoraModel.create(this.#vm, this, modelIndex)
      this.models.push(model)

      if (hasSchduler) {
        // @ts-expect-error ts has no type about scheduler
        await window.scheduler.yield()
      }
    }

    const hasLargeModel = this.models.some(
      (model) => model.metadata.largeStructureAuto,
    )
    if (hasLargeModel && !this.#vm.managers.structure.chainOnlyMode.value) {
      this.#vm.managers.structure.chainOnlyMode.next(true)
      this.#vm.managers.interaction.setGranularity('chain')
    }
    if (hasLargeModel) {
      this.#vm.managers.setting.setPickScale(0.1)
    }

    // Avoid repeated draw passes while building thousands of reprs for huge structures.
    const prevSelectionMode = this.#vm.plugin.selectionMode
    if (hasLargeModel) {
      this.#vm.managers.interaction.setSelectionMode(false)
    }
    canvas3d?.pause(true)
    try {
      // Build representations incrementally to reduce peak memory/GPU pressure.
      for (const model of this.models) {
        const steps = model.getDefaultReprBuildSteps()
        const commitSize = model.defaultReprCommitSize

        for (let i = 0; i < steps.length; i += commitSize) {
          const reprs = this.#vm.plugin.build()
          const batch = steps.slice(i, i + commitSize)
          for (const step of batch) step(reprs)

          await reprs.commit()
          VoraStructureEntry.#reprBuildPerf.batchCommits += 1

          if (hasSchduler) {
            // @ts-expect-error ts has no type about scheduler
            await window.scheduler.yield()
          }
        }
      }
    } finally {
      canvas3d?.resume()
      if (hasLargeModel) {
        this.#vm.managers.interaction.setSelectionMode(prevSelectionMode)
      }
    }

    VoraStructureEntry.#reprBuildPerf.entriesInitialized += 1
    VoraStructureEntry.#reprBuildPerf.modelsBuilt += this.models.length
    VoraStructureEntry.#reprBuildPerf.totalDurationMs +=
      performance.now() - startedAtMs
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
          this.#vm.managers.structure.changed.next({ reason: 'structure' })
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
          this.#vm.managers.structure.changed.next({ reason: 'structure' })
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
