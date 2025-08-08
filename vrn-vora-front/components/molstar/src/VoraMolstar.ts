import { PluginContext } from 'molstar/lib/mol-plugin/context'
import { DefaultPluginSpec, PluginSpec } from 'molstar/lib/mol-plugin/spec'
import { ColorNames } from 'molstar/lib/mol-util/color/names'
import { PluginConfig } from 'molstar/lib/mol-plugin/config'
import { PluginBehaviors } from 'molstar/lib/mol-plugin/behavior'
import { VoraStructureManager } from './structure/VoraStructureManager'
import { VoraSettingManager } from './setting/VoraSettingManager'
import { VoraCameraManager } from './camera/VoraCameraManager'

const MySpec: PluginSpec = {
  // ...DefaultPluginSpec(),
  actions: [],
  behaviors: [
    // PluginSpec.Behavior(PluginBehaviors.Representation.HighlightLoci),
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
  readonly managers: {
    structure: VoraStructureManager
    setting: VoraSettingManager
    camera: VoraCameraManager
  }

  private constructor(canvas: HTMLCanvasElement, container: HTMLDivElement) {
    this.#canvas = canvas
    this.#container = container

    this.plugin = new PluginContext(MySpec)
    this.managers = {
      structure: new VoraStructureManager(this),
      setting: new VoraSettingManager(this),
      camera: new VoraCameraManager(this),
    }
  }

  async #initialize() {
    await this.plugin.init()

    this.plugin.initViewer(this.#canvas, this.#container)
    this.plugin.handleResize()

    this.#addHandlers()
  }
  #addHandlers() {
    this.plugin.behaviors.interaction.click.subscribe((e) => {
      console.log('click', e, e.current.repr)

      // if (e.current.loci.kind === 'empty-loci') {
      //   // this.plugin.managers.structure.selection.clear()
      //   this.plugin.managers.structure.focus.clear()
      // } else {
      //   this.plugin.managers.structure.focus.setFromLoci(e.current.loci)
      //   console.log('focus loci', this.plugin.managers.structure.focus)
      // }

      // this.plugin.managers.structure.selection.entries.set
      this.plugin.managers.interactivity.lociSelects.select({
        loci: e.current.loci,
        // repr: e.current.repr,
      })

      setTimeout(() => {
        console.log(this.plugin.managers.structure.selection.entries)
        console.log(this.plugin.managers.structure.selection.additionsHistory)
      }, 1000)

      // if (e.current.loci.kind === 'empty-loci') {
      //   this.plugin.managers.camera.reset()
      // } else {
      //   this.plugin.managers.camera.focusLoci(e.current.loci) // loci: Loci
      // }
    })
    // this.plugin.behaviors.interaction.drag.subscribe((e) => {
    //   console.log('drag', e)
    // })
    this.plugin.behaviors.interaction.hover.subscribe((e) => {
      // if (e.current.loci.kind !== 'empty-loci') {
      //   console.log('hover with loci', e.current, e.position)
      //   this.plugin.managers.interactivity.lociHighlights.clearHighlights()
      //   this.plugin.managers.interactivity.lociHighlights.highlightOnly(
      //     e.current,
      //   )
      //   this.plugin.managers.interactivity.lociHighlights.highlight(e.current)
      // }
    })
    // this.plugin.behaviors.interaction.key.subscribe((e) => {
    //   console.log('key', e)
    // })
    // this.plugin.behaviors.interaction.keyReleased.subscribe((e) => {
    //   console.log('keyReleased', e)
    // })
    // this.plugin.behaviors.interaction.selectionMode.subscribe((e) => {
    //   console.log('selectionMode', e)
    // })

    // //?
    // this.plugin.behaviors.labels.highlight.subscribe((e) => {
    //   console.log('highlight', e)
    // })
  }
}
