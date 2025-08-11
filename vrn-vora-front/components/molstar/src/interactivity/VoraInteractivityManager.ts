import type { InteractivityManager } from 'molstar/lib/mol-plugin-state/manager/interactivity'
import type { VoraMolstar } from '../VoraMolstar'
import type { KeyInput } from 'molstar/lib/mol-util/input/input-observer'
import { MarkerAction } from 'molstar/lib/mol-util/marker-action'

export class VoraInteractivityManager {
  readonly vm: VoraMolstar

  get #plugin() {
    return this.vm.plugin
  }

  constructor(vm: VoraMolstar) {
    this.vm = vm
  }

  initialize() {
    const p = this.#plugin

    p.behaviors.interaction.click.subscribe(this.#handleClick)
    p.behaviors.interaction.drag.subscribe(this.#handleDrag)
    // p.behaviors.interaction.hover.subscribe(this.#handleHover)
    p.behaviors.interaction.key.subscribe(this.#handleKey)
    p.behaviors.interaction.keyReleased.subscribe(this.#handleKeyReleased)
    p.behaviors.interaction.selectionMode.subscribe(this.#handleSelectionMode)

    this.test()
  }

  test() {
    const p = this.#plugin

    p.behaviors.labels.highlight.subscribe((e) => {
      console.log('highlight', e)
      // this.vm.managers.interactivity.lociHighlights.highlight(e.labels)
    })
    // this.subscribe(this.plugin.behaviors.labels.highlight, e => this.setState({ labels: e.labels }));
  }

  #handleClick = (e: InteractivityManager.ClickEvent) => {
    console.log('VIM - click', e.current)
    const p = this.#plugin

    this.#plugin.managers.interactivity.lociHighlights.highlight(e.current)
    this.#plugin.canvas3d!.mark(e.current, MarkerAction.Highlight)

    // p.managers.lociLabels.

    // p.managers.structure.selection.fromSelections()
  }
  #handleDrag = (e: InteractivityManager.DragEvent) => {}
  #handleHover = (e: InteractivityManager.HoverEvent) => {
    console.log('VIM - Hover', e.current)

    this.#plugin.managers.interactivity.lociHighlights.highlight(e.current)
    this.#plugin.canvas3d!.mark(e.current, MarkerAction.Highlight)
    // const p = this.#plugin
    // const { current, buttons, modifiers } = e

    // if (!p.canvas3d == null || p.isBusy) return

    // const loci = {}
  }
  #handleKey = (e: KeyInput) => {}
  #handleKeyReleased = (e: KeyInput) => {}
  #handleSelectionMode = (mode: boolean) => {}
}
