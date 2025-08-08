import type { InteractivityManager } from 'molstar/lib/mol-plugin-state/manager/interactivity'
import type { VoraMolstar } from '../VoraMolstar'
import type { KeyInput } from 'molstar/lib/mol-util/input/input-observer'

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

    p.behaviors.labels.highlight.subscribe((e) => {
      console.log('highlight', e)
      // this.vm.managers.interactivity.lociHighlights.highlight(e.labels)
    })
    // this.subscribe(this.plugin.behaviors.labels.highlight, e => this.setState({ labels: e.labels }));

    p.behaviors.interaction.click.subscribe(this.#handleClick)
    p.behaviors.interaction.drag.subscribe(this.#handleDrag)
    p.behaviors.interaction.hover.subscribe(this.#handleHover)
    p.behaviors.interaction.key.subscribe(this.#handleKey)
    p.behaviors.interaction.keyReleased.subscribe(this.#handleKeyReleased)
    p.behaviors.interaction.selectionMode.subscribe(this.#handleSelectionMode)

    p.behaviors.interaction.selectionMode.subscribe((e) => {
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

  #handleClick = (e: InteractivityManager.ClickEvent) => {
    const p = this.#plugin

    console.log('click', e, e.current.repr)

    // if (e.current.loci.kind === 'empty-loci') {
    //   // this.plugin.managers.structure.selection.clear()
    //   this.plugin.managers.structure.focus.clear()
    // } else {
    //   this.plugin.managers.structure.focus.setFromLoci(e.current.loci)
    //   console.log('focus loci', this.plugin.managers.structure.focus)
    // }

    // this.plugin.managers.structure.selection.entries.set
    p.managers.interactivity.lociSelects.select({
      loci: e.current.loci,
      // repr: e.current.repr,
    })

    setTimeout(() => {
      console.log(p.managers.structure.selection.entries)
      console.log(p.managers.structure.selection.additionsHistory)
    }, 1000)

    this.#plugin.managers.camera

    // if (e.current.loci.kind === 'empty-loci') {
    //   this.plugin.managers.camera.reset()
    // } else {
    //   this.plugin.managers.camera.focusLoci(e.current.loci) // loci: Loci
    // }
  }
  #handleDrag = (e: InteractivityManager.DragEvent) => {}
  #handleHover = (e: InteractivityManager.HoverEvent) => {}
  #handleKey = (e: KeyInput) => {}
  #handleKeyReleased = (e: KeyInput) => {}
  #handleSelectionMode = (mode: boolean) => {}
}
