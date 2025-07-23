import { PluginContext } from 'molstar/lib/mol-plugin/context'
import type { PluginSpec } from 'molstar/lib/mol-plugin/spec'
import { ColorNames } from 'molstar/lib/mol-util/color/names'
import { PluginConfig } from 'molstar/lib/mol-plugin/config'
import { StructureManager } from './structure/VoraStructureManager'
import { SettingManager } from './setting/SettingManager'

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

export class VoraMolstar {
  static async create(canvas: HTMLCanvasElement, container: HTMLDivElement) {
    const vm = new VoraMolstar(canvas, container)
    await vm.#initialize()
    return vm
  }

  readonly #canvas: HTMLCanvasElement
  readonly #container: HTMLDivElement
  readonly plugin: PluginContext
  readonly managers: {
    structure: StructureManager
    setting: SettingManager
  }

  private constructor(canvas: HTMLCanvasElement, container: HTMLDivElement) {
    this.#canvas = canvas
    this.#container = container

    this.plugin = new PluginContext(MySpec)
    this.managers = {
      structure: new StructureManager(this),
      setting: new SettingManager(this),
    }
  }

  async #initialize() {
    await this.plugin.init()

    this.plugin.initViewer(this.#canvas, this.#container)
    this.plugin.handleResize()
  }
}
