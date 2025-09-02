import type { InteractivityManager } from 'molstar/lib/mol-plugin-state/manager/interactivity'
import type { VoraMolstar } from '../VoraMolstar'
import {
  ButtonsType,
  type KeyInput,
} from 'molstar/lib/mol-util/input/input-observer'
import type { Loci } from 'molstar/lib/mol-model/structure/structure/element/loci'
import type { Representation } from 'molstar/lib/mol-repr/representation'
import type { MarkerAction } from 'molstar/lib/mol-util/marker-action'
import { PluginCommands } from 'molstar/lib/mol-plugin/commands'
import { type StateObjectSelector } from 'molstar/lib/mol-state'
import { StructureElement } from 'molstar/lib/mol-model/structure'
import { isEmptyLoci } from 'molstar/lib/mol-model/loci'
import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'

export class VoraInteractionManager {
  readonly vm: VoraMolstar

  get #plugin() {
    return this.vm.plugin
  }

  #highlightLociMarkProvider = (
    interactionLoci: Representation.Loci,
    action: MarkerAction,
  ) => {
    if (!this.#plugin.canvas3d) return
    this.#plugin.canvas3d.mark(interactionLoci, action)
  }

  #selectLociMarkProvider = (
    reprLoci: Representation.Loci,
    action: MarkerAction,
  ) => {
    if (!this.#plugin.canvas3d) return
    this.#plugin.canvas3d.mark({ loci: reprLoci.loci }, action)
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
    const bi = this.#plugin.behaviors.interaction
    bi.click.subscribe(this.#handleClick)
    bi.hover.subscribe(this.#handleHover)
    bi.drag.subscribe(this.#handleDrag)
    bi.key.subscribe(this.#handleKey)
    bi.keyReleased.subscribe(this.#handleKeyReleased)
    bi.selectionMode.subscribe(this.#handleSelectionMode)

    const sse = this.#plugin.managers.structure.selection.events
    sse.loci.add.subscribe(this.#onLociAdded)
    sse.loci.remove.subscribe(this.#onLociRemoved)
    sse.loci.clear.subscribe(this.#onLociCleared)
    sse.changed.subscribe(this.#onChanged)
    sse.additionsHistoryUpdated.subscribe(this.#onAdditionsHistoryUpdated)

    // src/mol-plugin/behavior/dynamic/representation.ts
    // export const HighlightLoci = PluginBehavior.create({
    this.#plugin.managers.interactivity.lociHighlights.addProvider(
      this.#highlightLociMarkProvider,
    )

    // src/mol-plugin/behavior/dynamic/representation.ts >
    // export const SelectLoci = PluginBehavior.create({
    this.#plugin.managers.interactivity.lociSelects.addProvider(
      this.#selectLociMarkProvider,
    )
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

  selectOnly(selector: StateObjectSelector) {
    const structure = selector?.data
    if (!structure) return

    this.#plugin.managers.interactivity.lociSelects.deselectAll()

    const loci = StructureElement.Loci.all(structure)
    this.#plugin.managers.interactivity.lociSelects.selectOnly({ loci })
  }

  selectToggle(selector: StateObjectSelector) {
    const structure = selector?.data
    if (!structure) return

    const loci = StructureElement.Loci.all(structure)
    this.#plugin.managers.interactivity.lociSelects.toggle({ loci })
  }

  clearSelections() {
    this.#plugin.managers.interactivity.lociSelects.deselectAll()
  }

  hasSelection(
    selector: StateObjectSelector<PluginStateObject.Molecule.Structure>,
  ) {
    const structure = selector.data
    if (!structure) return false

    const loci = StructureElement.Loci.all(structure)

    const selectionEntry = this.#plugin.managers.structure.selection.entries
      .values()
      .toArray()

    for (const sel of selectionEntry) {
      if (structure.model == null || sel.structure == null) continue
      if (structure.model.id !== sel.structure.model.id) continue

      if (StructureElement.Loci.areIntersecting(loci, sel.selection)) {
        return {
          all: StructureElement.Loci.isSubset(sel.selection, loci),
        }
      }
    }

    return false
  }

  /**
   * Support Structure, Component
   *
   * Not Data, Trajectory, Model
   */
  highlightOnly(selector: StateObjectSelector) {
    this.#plugin.commands.dispatch(
      PluginCommands.Interactivity.Object.Highlight,
      {
        state: selector.cell!.parent!,
        ref: selector.ref,
      },
    )
  }
  clearHighlights() {
    this.#plugin.commands.dispatch(
      PluginCommands.Interactivity.ClearHighlights,
      {},
    )
  }

  #handleClick = (e: InteractivityManager.ClickEvent) => {
    if (isEmptyLoci(e.current.loci)) {
      switch (e.button) {
        case ButtonsType.Flag.Primary:
          // MarkAction.Deselect not call with structure.selection.clear()
          // deselectAll method call MarkAction.Deselect after structure.selection.clear()
          this.#plugin.managers.interactivity.lociSelects.deselectAll()
          break
        case ButtonsType.Flag.Secondary:
          // TODO rightclick empty space
          break

        default:
          break
      }

      return // TERMINATED
    }

    // rightclick
    if (e.button === ButtonsType.Flag.Secondary) {
      return // TERMINATED
    }

    // leftclick
    if (e.button === ButtonsType.Flag.Primary) {
      switch (true) {
        case e.modifiers.shift:
          // TODO
          break
        case e.modifiers.control:
          this.#plugin.managers.interactivity.lociSelects.toggle({
            loci: e.current.loci,
            // without representation.
          })
          break

        default:
          this.#plugin.managers.interactivity.lociSelects.deselectAll()
          this.#plugin.managers.interactivity.lociSelects.selectOnly({
            loci: e.current.loci,
            // without representation.
          })
          break
      }
      return // TERMINATED
    }

    // middleclick
    if (e.button === ButtonsType.Flag.Auxilary) {
      return // TERMINATED
    }

    // browser back
    if (e.button === ButtonsType.Flag.Forth) {
      return // TERMINATED
    }

    // browser forward
    if (e.button === ButtonsType.Flag.Five) {
      return // TERMINATED
    }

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
    // console.log('VIM - Hover', e.current)
    if (isEmptyLoci(e.current.loci)) {
      this.#plugin.managers.interactivity.lociHighlights.clearHighlights()
    } else {
      this.#plugin.managers.interactivity.lociHighlights.highlightOnly(
        e.current,
      )
    }
  }
  #handleDrag = (e: InteractivityManager.DragEvent) => {
    // console.log('VIM - Drag', e)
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

  #onAdditionsHistoryUpdated = () => {
    console.log(
      'addhis updated',
      this.#plugin.managers.structure.selection.additionsHistory,
    )
  }
  #onLociAdded = (loci: Loci) => {
    console.log(
      'loci add',
      loci,
      this.#plugin.managers.structure.selection.entries,
    )
  }
  #onLociRemoved = (loci: Loci) => {
    console.log(
      'loci remove',
      loci,
      this.#plugin.managers.structure.selection.entries,
    )
  }
  #onLociCleared = () => {
    console.log('loci clear', this.#plugin.managers.structure.selection.entries)
  }
  #onChanged = () => {
    console.log(
      'selection changed',
      this.#plugin.managers.structure.selection.entries,
    )
  }

  #legacytestcode() {
    const p = this.#plugin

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

      // if (e.current.loci.kind === 'empty-loci') {
      //   this.plugin.managers.camera.reset()
      // } else {
      //   this.plugin.managers.camera.focusLoci(e.current.loci) // loci: Loci
      // }
    })

    // this.subscribe(this.plugin.behaviors.labels.highlight, e => this.setState({ labels: e.labels }));
  }
}
