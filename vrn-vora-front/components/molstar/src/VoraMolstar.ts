import { PluginContext } from 'molstar/lib/mol-plugin/context'
import { DefaultPluginSpec, PluginSpec } from 'molstar/lib/mol-plugin/spec'
import { ColorNames } from 'molstar/lib/mol-util/color/names'
import { PluginConfig } from 'molstar/lib/mol-plugin/config'
import { PluginBehaviors } from 'molstar/lib/mol-plugin/behavior'
import { VoraStructureManager } from './structure/VoraStructureManager'
import { VoraSettingManager } from './setting/VoraSettingManager'
import { VoraCameraManager } from './camera/VoraCameraManager'
import { VoraInteractivityManager } from './interactivity/VoraInteractivityManager'

const MySpec: PluginSpec = {
  // ...DefaultPluginSpec(),
  actions: [],
  behaviors: [
    PluginSpec.Behavior(PluginBehaviors.Representation.HighlightLoci),
    // PluginSpec.Behavior(PluginBehaviors.Representation.SelectLoci),
    PluginSpec.Behavior(PluginBehaviors.Camera.CameraAxisHelper),
  ],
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
  readonly managers: Readonly<{
    structure: VoraStructureManager
    setting: VoraSettingManager
    camera: VoraCameraManager
    interactivity: VoraInteractivityManager
  }>

  private constructor(canvas: HTMLCanvasElement, container: HTMLDivElement) {
    this.#canvas = canvas
    this.#container = container

    this.plugin = new PluginContext(MySpec)
    this.managers = {
      structure: new VoraStructureManager(this),
      setting: new VoraSettingManager(this),
      camera: new VoraCameraManager(this),
      interactivity: new VoraInteractivityManager(this),
    }
  }

  async #initialize() {
    await this.plugin.init()

    this.plugin.initViewer(this.#canvas, this.#container)
    this.plugin.handleResize()

    this.managers.interactivity.initialize()
  }
}
