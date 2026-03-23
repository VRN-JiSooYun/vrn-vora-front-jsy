import { PluginContext } from 'molstar/lib/mol-plugin/context'
import { VoraStructureManager } from './structure/VoraStructureManager'
import { VoraSettingManager } from './setting/VoraSettingManager'
import { VoraCameraManager } from './camera/VoraCameraManager'
import { VoraInteractionManager } from './interactivity/VoraInteractionManager'
import { VoraMolstarSpec } from './VoraMolstarSpec'
import { setSubtreeVisibility } from 'molstar/lib/mol-plugin/behavior/static/state'
import { PluginCommands } from 'molstar/lib/mol-plugin/commands'
import type { StateObjectSelector } from 'molstar/lib/mol-state'
import { VoraShapeManager } from './shape/VoraShapeManager'

export type VoraComponentRepresentationEntry = {
  ref: string | undefined
  label: string | undefined
  isHidden: boolean
}

export type VoraComponentListEntry = {
  structureIndex: number
  componentIndex: number
  structureRef: string
  structureLabel: string | undefined
  componentRef: string | undefined
  componentLabel: string | undefined
  isHidden: boolean
  representations: VoraComponentRepresentationEntry[]
}

export class VoraMolstar {
  static async create(canvas: HTMLCanvasElement, container: HTMLDivElement) {
    const vm = new VoraMolstar(canvas, container)
    await vm.#initialize()
    return vm
  }

  readonly #canvas: HTMLCanvasElement
  readonly #container: HTMLDivElement
  readonly plugin: PluginContext
  readonly managers: Readonly<{
    structure: VoraStructureManager
    shape: VoraShapeManager
    setting: VoraSettingManager
    camera: VoraCameraManager
    interaction: VoraInteractionManager
  }>

  private constructor(canvas: HTMLCanvasElement, container: HTMLDivElement) {
    this.#canvas = canvas
    this.#container = container

    this.plugin = new PluginContext(VoraMolstarSpec)
    this.managers = {
      structure: new VoraStructureManager(this),
      shape: new VoraShapeManager(this),
      setting: new VoraSettingManager(this),
      camera: new VoraCameraManager(this),
      interaction: new VoraInteractionManager(this),
    }
  }

  async #initialize() {
    await this.plugin.init()
    await this.plugin.initViewerAsync(this.#canvas, this.#container)

    this.plugin.handleResize()
  }

  getComponentList(): VoraComponentListEntry[] {
    const structures =
      this.plugin.managers.structure.hierarchy.current.structures

    const list = structures.flatMap((structure, structureIndex) =>
      (structure.components ?? []).map((component: any, componentIndex) => ({
        structureIndex,
        componentIndex,
        structureRef: structure.cell.transform.ref,
        structureLabel: structure.cell.obj?.label,
        componentRef: component.cell?.transform.ref ?? component.cell?.ref,
        componentLabel: component.cell?.obj?.label,
        isHidden: !!component.cell?.state?.isHidden,
        representations: (component.representations ?? []).map((r: any) => ({
          ref: r.cell?.transform.ref ?? r.cell?.ref,
          label: r.cell?.obj?.label,
          isHidden: !!r.cell?.state?.isHidden,
        })),
      })),
    )

    return list
  }

  logComponentList() {
    const list = this.getComponentList()
    console.log('[VoraMolstar] component list', list)
    return list
  }

  cmd = {
    deleteObjects: async (selectors: StateObjectSelector[]) => {
      const update = this.plugin.build()
      for (const selector of selectors) {
        update.delete(selector)
      }
      await update.commit()
      this.managers.structure.changed.next({ reason: 'structure' })
    },

    toggleVisibility: (selector: StateObjectSelector) => {
      if (!selector?.ref || !this.plugin.state.data.cells.has(selector.ref))
        return Promise.resolve()

      return this.plugin.commands
        .dispatch(PluginCommands.State.ToggleVisibility, {
          state: this.plugin.state.data,
          ref: selector.ref,
        })
        .then(() => {
          this.managers.structure.changed.next({ reason: 'structure' })
        })
    },
    setSubtreeVisibility: (selector: StateObjectSelector, visible: boolean) => {
      if (!selector?.ref || !this.plugin.state.data.cells.has(selector.ref))
        return

      if (selector?.ref == null) return
      // 3rd param is isHidden
      setSubtreeVisibility(this.plugin.state.data, selector.ref, !visible)
      this.managers.structure.changed.next({ reason: 'structure' })
    },

    toggleCollapsed: (selector: StateObjectSelector) => {
      if (!selector?.ref || !this.plugin.state.data.cells.has(selector.ref))
        return Promise.resolve()
      if (selector.cell?.parent == null) return Promise.resolve()

      return this.plugin.commands
        .dispatch(PluginCommands.State.ToggleExpanded, {
          state: selector.cell!.parent!,
          ref: selector.ref,
        })
        .then(() => {
          this.managers.structure.changed.next({ reason: 'ui' })
        })
    },

    // there is no 1 Standard way to update label, so commented out for now
    // Check src/mol-plugin-state/manager/structure/component.ts > updateLabel method
    // updateLabel: (selector: StateObjectSelector, label: string) => {
    //   if (selector.cell == null) return
    //
    //   this.plugin
    //     .build()
    //     .to(selector.ref)
    //     .update(selector.cell.transform.transformer!, (old) => {
    //       old.label = label
    //     })
    //     .commit({
    //       canUndo: true,
    //     })
    // },

    watchStateUpdated: (
      selector: StateObjectSelector,
      callback: () => unknown,
    ) => {
      return this.plugin.state.data.events.cell.stateUpdated.subscribe((e) => {
        if (e.ref === selector.ref && e.state === selector.cell?.parent)
          callback()
      })
    },
  }
}
