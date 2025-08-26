import type { InteractivityManager } from 'molstar/lib/mol-plugin-state/manager/interactivity'
import type { VoraMolstar } from '../VoraMolstar'
import type { KeyInput } from 'molstar/lib/mol-util/input/input-observer'
// import { MarkerAction } from 'molstar/lib/mol-util/marker-action'

export class VoraInteractionManager {
  readonly vm: VoraMolstar

  get #plugin() {
    return this.vm.plugin
  }

  constructor(vm: VoraMolstar) {
    this.vm = vm
    // @ts-ignore
    window.im = this
  }

  /**
   * initialize method must be called after plugin init
   *
   * so this method is called in #initialize by VoraMolstar instance
   */
  initialize() {
    const p = this.#plugin
    const sse = p.managers.structure.selection.events

    sse.additionsHistoryUpdated.subscribe(() => {
      console.log(
        'additionsHistoryUpdated',
        p.managers.structure.selection.additionsHistory,
      )
    })

    sse.loci.add.subscribe((loci) => {
      console.log('selection add', loci, p.managers.structure.selection.entries)
    })
    sse.loci.remove.subscribe((loci) => {
      console.log(
        'selection remove',
        loci,
        p.managers.structure.selection.entries,
      )
    })

    sse.loci.clear.subscribe(() => {
      console.log('selection clear', p.managers.structure.selection.entries)
    })

    sse.changed.subscribe(() => {
      console.log('selection changed', p.managers.structure.selection.entries)
    })

    const bi = p.behaviors.interaction
    bi.click.subscribe(this.#handleClick)
    bi.hover.subscribe(this.#handleHover)
    bi.drag.subscribe(this.#handleDrag)
    bi.key.subscribe(this.#handleKey)
    bi.keyReleased.subscribe(this.#handleKeyReleased)
    bi.selectionMode.subscribe(this.#handleSelectionMode)
  }

  setSelectionMode(enabled: boolean) {
    // this.managers.interactivity?.lociSelects.deselectAll();
    // get selectionMode() { return this.behaviors.interaction.selectionMode.value; }
    // set selectionMode(mode: boolean) { this.behaviors.interaction.selectionMode.next(mode); }
    this.#plugin.selectionMode = enabled
  }

  setGranularity(
    granularity:
      | 'element'
      | 'operator'
      | 'residue'
      | 'entity'
      | 'chain'
      | 'model'
      | 'structure'
      | 'elementInstances'
      | 'residueInstances'
      | 'chainInstances',
  ) {
    this.#plugin.managers.interactivity.setProps({ granularity })
  }

  #handleClick = (e: InteractivityManager.ClickEvent) => {
    console.log('VIM - click', e.current)

    // // 이거 해야 select 추가됨
    // p.managers.interactivity.lociSelects.select({
    //   loci: e.current.loci,
    //   repr: e.current.repr,
    // })

    // // p.managers.interactivity.lociSelects.

    // // this.#plugin.managers.interactivity.lociHighlights.highlight(e.current)
    // // this.#plugin.canvas3d!.mark(e.current, MarkerAction.Highlight)
    // // this.#plugin.canvas3d!.mark(e.current, MarkerAction.Clear)

    // // p.managers.lociLabels.
    // // p.managers.structure.selection.fromLoci(e)
    // console.log(p.managers.structure.selection.entries)
    // console.log(p.managers.structure.selection.additionsHistory)
    // // p.managers.structure.selection.fromSelections()
  }
  #handleHover = (e: InteractivityManager.HoverEvent) => {
    console.log('VIM - Hover', e.current)

    // this.#plugin.managers.interactivity.lociHighlights.highlight(e.current)
    // this.#plugin.canvas3d!.mark(e.current, MarkerAction.Highlight)
    // // const p = this.#plugin
    // // const { current, buttons, modifiers } = e

    // // if (!p.canvas3d == null || p.isBusy) return

    // // const loci = {}
  }
  #handleDrag = (e: InteractivityManager.DragEvent) => {
    console.log('VIM - Drag', e)
  }
  #handleKey = (e: KeyInput) => {
    console.log('VIM - Key', e)
  }
  #handleKeyReleased = (e: KeyInput) => {
    console.log('VIM - KeyReleased', e)
  }
  #handleSelectionMode = (mode: boolean) => {
    console.log('VIM - SelectionMode', mode)
  }

  #legacytestcode() {
    const p = this.#plugin

    p.managers.interactivity.lociSelects.deselectAll()
    p.managers.structure.selection.clear()
    // p.managers.interactivity.lociHighlights.clearHighlights()

    // if (!p.canvas3d) return

    // p.canvas3d.mark({ kind: 'empty-loci' }, MarkerAction.Clear)

    // this.plugin.managers.interactivity.lociHighlights.clearHighlights()
    // this.plugin.managers.interactivity.lociSelects.clear()

    // if (this.plugin.canvas3d == null) return

    // this.plugin.canvas3d.mark({ kind: 'empty-loci' }, MarkerAction

    p.behaviors.interaction.click.subscribe((e) => {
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

      // if (e.current.loci.kind === 'empty-loci') {
      //   this.plugin.managers.camera.reset()
      // } else {
      //   this.plugin.managers.camera.focusLoci(e.current.loci) // loci: Loci
      // }
    })

    p.behaviors.interaction.hover.subscribe((e) => {
      if (e.current.loci.kind !== 'empty-loci') {
        console.log('hover with loci', e.current, e.position)
        p.managers.interactivity.lociHighlights.clearHighlights()
        p.managers.interactivity.lociHighlights.highlightOnly(e.current)
        p.managers.interactivity.lociHighlights.highlight(e.current)
      }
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
    // this.plugin.behaviors.interaction.drag.subscribe((e) => {
    //   console.log('drag', e)
    // })
    // this.plugin.behaviors.labels.highlight.subscribe((e) => {
    //   console.log('highlight', e)
    // })

    // this.subscribe(this.plugin.behaviors.labels.highlight, e => this.setState({ labels: e.labels }));
  }
}
