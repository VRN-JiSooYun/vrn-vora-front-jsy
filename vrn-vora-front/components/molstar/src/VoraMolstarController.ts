import { PluginContext } from 'molstar/lib/mol-plugin/context'
import type { PluginSpec } from 'molstar/lib/mol-plugin/spec'
import { ColorNames } from 'molstar/lib/mol-util/color/names'
import { PluginConfig } from 'molstar/lib/mol-plugin/config'
import { VStructReprPresetProvider1 } from './presets/StructurePresentationPresetProviders'
import { VTrajHierPresetProvider1 } from './presets/TrajectoryHierarchyPresetProvider'
import { StructureManager } from './managers/StructureManager'
import { SettingManager } from './managers/SettingManager'

const MySpec: PluginSpec = {
  // ...DefaultPluginSpec(),
  actions: [],
  behaviors: [],
  animations: [],
  canvas3d: {
    renderer: {
      backgroundColor: ColorNames.gainsboro,
    },
  },
  config: [[PluginConfig.VolumeStreaming.Enabled, false]],
}

export class VoraMolstarController {
  readonly canvas: HTMLCanvasElement
  readonly container: HTMLDivElement
  readonly plugin: PluginContext
  readonly events: EventTarget
  readonly managers: {
    structure: StructureManager
    setting: SettingManager
  }

  constructor(canvas: HTMLCanvasElement, container: HTMLDivElement) {
    this.canvas = canvas
    this.container = container
    this.plugin = new PluginContext(MySpec)
    this.events = new EventTarget()
    this.managers = {
      structure: new StructureManager(this),
      setting: new SettingManager(this),
    }

    this.#initialize()
  }

  #initialize() {
    const plugin = this.plugin

    plugin
      .init()
      .then(() => {
        plugin.initViewer(this.canvas, this.container)
        plugin.handleResize()

        plugin.builders.structure.representation.registerPreset(
          VStructReprPresetProvider1,
        )
        plugin.builders.structure.hierarchy.registerPreset(
          VTrajHierPresetProvider1,
        )

        this.events.dispatchEvent(new CustomEvent('init'))
      })
      .catch((error) => {
        console.error('Error initializing mol* viewer:', error)
      })
  }
}
