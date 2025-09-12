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
import { to_mmCIF } from 'molstar/lib/mol-model/structure'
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

    this.plugin.initViewer(this.#canvas, this.#container)
    this.plugin.handleResize()

    this.managers.interaction.initialize()
    this.managers.interaction.setSelectionMode(true)
    this.managers.interaction.setGranularity('element')
  }

  cmd = {
    toggleVisibility: (selector: StateObjectSelector) => {
      return this.plugin.commands
        .dispatch(PluginCommands.State.ToggleVisibility, {
          state: this.plugin.state.data,
          ref: selector.cell!.transform.ref,
        })
        .then(() => {
          this.managers.structure.changed.next(null)
        })
    },
    setSubtreeVisibility: (selector: StateObjectSelector, visible: boolean) => {
      // 3rd param is isHidden
      setSubtreeVisibility(this.plugin.state.data, selector.ref, !visible)
      this.managers.structure.changed.next(null)
    },

    toggleCollapsed: (selector: StateObjectSelector) => {
      return this.plugin.commands
        .dispatch(PluginCommands.State.ToggleExpanded, {
          state: selector.cell!.parent!,
          ref: selector.cell!.transform.ref,
        })
        .then(() => {
          this.managers.structure.changed.next(null)
        })
    },

    updateLabel: (selector: StateObjectSelector, label: string) => {
      if (selector.cell == null) return

      this.plugin
        .build()
        .to(selector.ref)
        .update(selector.cell.transform.transformer!, (old) => {
          old.label = label
        })
        .commit({
          canUndo: true,
        })
    },

    watchStateUpdated: (
      selector: StateObjectSelector,
      callback: () => unknown,
    ) => {
      return this.plugin.state.data.events.cell.stateUpdated.subscribe((e) => {
        if (e.ref === selector.ref && e.state === selector.cell?.parent)
          callback()
      })
    },

    exportData: () => {
      // TODO refactor
      const str = to_mmCIF(
        'file',
        [
          this.managers.structure.entries[0]!.protein.chains.get('A')!.component
            .data!,
          this.managers.structure.entries[0]!.protein.chains.get('B')!.component
            .data!,
          // this.managers.structure.entries[0]!.protein.chains.get('C')!.component
          //   .data!,
          // this.managers.structure.entries[0]!.protein.chains.get('D')!.component
          //   .data!,
          // this.managers.structure.entries[0]!.protein.chains.get('E')!.component
          //   .data!,
          // this.managers.structure.entries[0]!.protein.chains.get('F')!.component
          //   .data!,
          // this.managers.structure.entries[0]!.protein.component.data!,
          // this.managers.structure.entries[0]!.water.component.data!,
        ] as any,
        false,
        {
          // copyAllCategories: true,
          doNotReindexAtomSiteId: true,
          skipCategoryNames: new Set(
            // names,
            ['struct_conf', 'struct_conn', 'struct_sheet_range'],
          ),
          copyAllCategories: false,
        },
      ) as string

      const file = new File([str], 'export-3g6z-chains.cif', {
        type: 'text/plain',
      })

      const url = URL.createObjectURL(file)
      const a = document.createElement('a')
      a.href = url
      a.download = 'export-3g6z-chains.cif'
      a.click()
      URL.revokeObjectURL(url)
    },
  }
}
