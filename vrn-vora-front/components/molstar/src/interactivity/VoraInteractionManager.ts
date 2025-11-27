import type { InteractivityManager } from 'molstar/lib/mol-plugin-state/manager/interactivity'
import type { VoraMolstar } from '../VoraMolstar'
import {
  ButtonsType,
  type KeyInput,
} from 'molstar/lib/mol-util/input/input-observer'
import type { Representation } from 'molstar/lib/mol-repr/representation'
import { MarkerAction } from 'molstar/lib/mol-util/marker-action'
import { PluginCommands } from 'molstar/lib/mol-plugin/commands'
import { StateObjectSelector } from 'molstar/lib/mol-state'
import {
  Bond,
  Structure,
  StructureElement,
  type Unit,
} from 'molstar/lib/mol-model/structure'
import { EveryLoci, isEmptyLoci, Loci } from 'molstar/lib/mol-model/loci'
import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'
import { OrderedSet } from 'molstar/lib/mol-data/int'
import { BehaviorSubject, Subject } from 'rxjs'
import type { UnitIndex } from 'molstar/lib/mol-model/structure/structure/element/util'
import { Vec3 } from 'molstar/lib/mol-math/linear-algebra'
import type { VoraResidue } from '../structure/entities/VoraResidue'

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

  readonly highlightLabelChanged = new Subject<HighlightLabelChangedEvent>()

  readonly selectionChanged = new Subject<unknown>()

  readonly anySelection = new BehaviorSubject<boolean>(false)

  constructor(vm: VoraMolstar) {
    this.vm = vm
  }

  /**
   * initialize method must be called after plugin init
   *
   * so this method is called in #initialize by VoraMolstar instance
   */
  initialize() {
    const bi = this.#plugin.behaviors.interaction
    bi.click.subscribe(this.#handleClickRaw)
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

  deselect(selector: StateObjectSelector) {
    const structure = selector?.data
    if (!structure) return

    const loci = StructureElement.Loci.all(structure)
    this.#plugin.managers.interactivity.lociSelects.deselect({ loci })
  }

  select(selector: StateObjectSelector): void
  select(loci: Loci): void
  select(arg: StateObjectSelector | Loci): void {
    const loci = this.#toLoci(arg)
    if (loci == null) return

    this.#plugin.managers.interactivity.lociSelects.select({ loci })
  }

  selectOnly(selector: StateObjectSelector) {
    // you should call clearSelections
    // because selectOnly just clear structure that loci based on
    this.clearSelections()

    const structure = selector?.data
    if (!structure) return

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

    for (const sel of this.#plugin.managers.structure.selection.entries.values()) {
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

  clearEveryMarks() {
    this.#plugin.canvas3d?.mark({ loci: EveryLoci }, MarkerAction.Clear)
  }

  reapplySelectionMarks() {
    for (const entry of this.#plugin.managers.structure.selection.entries.values()) {
      this.#plugin.canvas3d?.mark(
        { loci: entry.selection },
        MarkerAction.Select,
      )
    }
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

  readonly #dblclickTimeout = 200
  #clickTimeoutId: ReturnType<typeof setTimeout> | null = null
  #handleClickRaw = (e: InteractivityManager.ClickEvent) => {
    if (this.#clickTimeoutId) {
      clearTimeout(this.#clickTimeoutId)
      this.#clickTimeoutId = null
      this.#handleDblclick(e)
    } else {
      this.#clickTimeoutId = setTimeout(() => {
        this.#clickTimeoutId = null
        this.#handleClick(e)
      }, this.#dblclickTimeout)
    }
  }

  #handleClick = (e: InteractivityManager.ClickEvent) => {
    if (isEmptyLoci(e.current.loci)) {
      if (e.modifiers.control) {
        return // TERMINATED
      }

      switch (e.button) {
        case ButtonsType.Flag.Primary:
          // MarkAction.Deselect not call with structure.selection.clear()
          // deselectAll method call MarkAction.Deselect after structure.selection.clear()
          this.#plugin.managers.interactivity.lociSelects.deselectAll()
          break
        case ButtonsType.Flag.Secondary:
          break

        default:
          break
      }

      return // TERMINATED
    }

    // rightclick
    if (e.button === ButtonsType.Flag.Secondary) {
      if (this.vm.managers.camera.autofitEnabled.value) {
        // move camera with zoom
        this.vm.managers.camera.focusLoci(e.current.loci)
      } else {
        // move camera without changing zoom level
        const loci = this.#normalizeLoci(e.current.loci)
        if (loci.kind !== 'element-loci') {
          console.warn('rightclick normalize loci is not element-loci', loci)
          return
        }
        const center = StructureElement.Loci.getBoundary(loci).sphere.center

        this.#plugin.canvas3d?.camera.center(center, 200)
      }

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
  }

  #handleDblclick = (e: InteractivityManager.ClickEvent) => {
    if (isEmptyLoci(e.current.loci)) {
      if (e.modifiers.control) {
        return // TERMINATED
      }

      switch (e.button) {
        case ButtonsType.Flag.Primary:
          // MarkAction.Deselect not call with structure.selection.clear()
          // deselectAll method call MarkAction.Deselect after structure.selection.clear()
          this.#plugin.managers.interactivity.lociSelects.deselectAll()
          break
        case ButtonsType.Flag.Secondary:
          break

        default:
          break
      }

      return // TERMINATED
    }

    // CAUTION
    //
    // check how molstar handle toggle works
    // they normalize loci with granularity first
    // src/mol-plugin-state/manager/interactivity.ts
    const loci = this.#normalizeLoci(e.current.loci)

    const hasSelection = this.#plugin.managers.structure.selection.has(loci)
    const isLastSelection =
      this.#plugin.managers.structure.selection.additionsHistory.at(0)?.loci
        .kind === 'element-loci' &&
      StructureElement.Loci.isSubset(
        this.#plugin.managers.structure.selection.additionsHistory.at(0)!.loci,
        loci,
      )

    // CASE A: Extend selection from Base Selection
    if (hasSelection && isLastSelection) {
      const lastAdded =
        this.#plugin.managers.structure.selection.additionsHistory.at(0)!

      const levelUpLoci = this.#levelUpLoci(lastAdded.loci)

      this.#plugin.managers.structure.selection.modifyHistory(
        lastAdded,
        'remove',
      )

      this.#plugin.managers.interactivity.lociSelects.select({
        loci: levelUpLoci,
      })
    } else {
      const levelUpLoci = this.#levelUpLoci(loci)

      if (e.modifiers.control === false) {
        this.#plugin.managers.interactivity.lociSelects.deselectAll()
      }

      this.#plugin.managers.interactivity.lociSelects.select({
        loci: levelUpLoci,
      })
    }
  }
  #handleHover = (e: InteractivityManager.HoverEvent) => {
    const lh = this.#plugin.managers.interactivity.lociHighlights

    const {
      //
      current,
      position,
      //
      modifiers,
      button,
      buttons,
      page,
    } = e

    const loci = current.loci

    if (loci.kind === 'empty-loci') {
      lh.clearHighlights()
      this.highlightLabelChanged.next({ kind: loci.kind })
      return
    }

    lh.highlightOnly(current)

    switch (loci.kind) {
      case 'element-loci':
        {
          const elements = loci.elements.flatMap((elementsPerUnit) => {
            const { indices, unit } = elementsPerUnit
            return OrderedSet.toArray(indices).map((i) => unit.elements[i]!)
          })

          const model = loci.structure.model

          const entry = this.vm.managers.structure.entries.find((entry) =>
            entry.models.some((m) => m.model.data?.id === model.id),
          )
          if (entry == null) break

          if (elements.length > 0) {
            // Case 1: One Atom Only
            const eIdx = elements.at(0)!
            const rIdx = model.atomicHierarchy.residueAtomSegments.index[eIdx]!
            const cIdx = model.atomicHierarchy.chainAtomSegments.index[eIdx]!

            const formalCharge = elements.reduce((acc, currEIdx) => {
              const fc =
                model.atomicHierarchy.atoms.pdbx_formal_charge.value(
                  currEIdx,
                ) ?? 0
              return acc + fc
            }, 0)

            this.highlightLabelChanged.next({
              kind: loci.kind,
              entryName: entry.data.cell?.obj?.label ?? '',
              chain: model.atomicHierarchy.chains.auth_asym_id.value(cIdx),
              formalCharge,
              residue: {
                labelCompId:
                  model.atomicHierarchy.atoms.label_comp_id.value(eIdx),
                authSeqId:
                  model.atomicHierarchy.residues.auth_seq_id.value(rIdx),
              },
              atom:
                elements.length === 1
                  ? // Case 1-1: only one atom
                    {
                      id: model.atomicConformation.atomId.value(eIdx),
                      typeSymbol:
                        model.atomicHierarchy.atoms.type_symbol.value(eIdx),
                      authAtomId:
                        model.atomicHierarchy.atoms.auth_atom_id.value(eIdx),
                      x: model.atomicConformation.x[eIdx]!,
                      y: model.atomicConformation.y[eIdx]!,
                      z: model.atomicConformation.z[eIdx]!,
                    }
                  : // Case 1-2: multiple atoms in one residue
                    undefined,
            })
          }
        }
        break
      case 'bond-loci':
        {
          const [bond] = loci.bonds!
          if (bond == null) break

          const getInfo = (
            index: UnitIndex,
            structure: Structure,
            unit: Unit,
          ) => {
            const model = structure.model
            const entry = this.vm.managers.structure.entries.find((entry) =>
              entry.models.some((m) => m.model.data?.id === model.id),
            )
            if (entry == null) return null

            const eIdx = unit.elements[index]!
            const rIdx = model.atomicHierarchy.residueAtomSegments.index[eIdx]!
            const cIdx = model.atomicHierarchy.chainAtomSegments.index[eIdx]!

            const entryName = entry.data.cell?.obj?.label ?? ''
            const chain = model.atomicHierarchy.chains.auth_asym_id.value(cIdx)
            const residue = {
              labelCompId:
                model.atomicHierarchy.atoms.label_comp_id.value(eIdx),
              authSeqId: model.atomicHierarchy.residues.auth_seq_id.value(rIdx),
            }
            const atom = {
              id: model.atomicConformation.atomId.value(eIdx),
              typeSymbol: model.atomicHierarchy.atoms.type_symbol.value(eIdx),
              authAtomId: model.atomicHierarchy.atoms.auth_atom_id.value(eIdx),
              x: model.atomicConformation.x[eIdx]!,
              y: model.atomicConformation.y[eIdx]!,
              z: model.atomicConformation.z[eIdx]!,
            }

            const formalCharge =
              model.atomicHierarchy.atoms.pdbx_formal_charge.value(eIdx)

            return {
              entryName,
              chain,
              residue,
              formalCharge,
              atom,
            }
          }

          const fst = getInfo(bond.aIndex, loci.structure, bond.aUnit)
          const snd = getInfo(bond.bIndex, loci.structure, bond.bUnit)
          if (fst == null || snd == null) break

          this.highlightLabelChanged.next({
            kind: loci.kind,
            pair: [fst, snd].sort((a, b) => a.atom.id - b.atom.id) as [
              typeof fst,
              typeof snd,
            ],
          })
        }
        break

      // case 'structure-loci':
      //   break

      // // shape-related
      // case 'shape-loci':
      // case 'group-loci':
      //   break

      // // volume-related
      // case 'volume-loci':
      // case 'isosurface-loci':
      // case 'cell-loci':
      // case 'segment-loci':
      //   break

      // // others
      // case 'every-loci':
      // case 'empty-loci':
      // case 'data-loci':
      default:
        break
    }
  }
  #handleDrag = (e: InteractivityManager.DragEvent) => {
    // console.debug('VIM - Drag', e.current.loci, e.current.repr)
  }
  #handleKey = (e: KeyInput) => {
    // console.debug('VIM - Key', e)
    // switch (e.code) {
    //   default:
    //     break
    // }
  }
  #handleKeyReleased = (e: KeyInput) => {
    // console.debug('VIM - KeyReleased', e)
    switch (e.code) {
      case 'Escape':
        this.#plugin.managers.interactivity.lociSelects.deselectAll()
        break
      case 'Home':
        this.toCenter()
        break

      default:
        break
    }
  }
  #handleSelectionMode = (mode: boolean) => {
    // console.debug('VIM - SelectionMode', mode)
  }

  #onAdditionsHistoryUpdated = () => {
    /**
     * CAUTION: additionsHistoryUpdated element is added by unshift,
     * so the last added element is at index 0, not at the end of the array
     */
    // console.debug(
    //   'addhis updated',
    //   this.#plugin.managers.structure.selection.additionsHistory,
    // )
  }
  #onLociAdded = (loci: StructureElement.Loci) => {
    // console.debug(
    //   'loci add',
    //   loci,
    //   this.#plugin.managers.structure.selection.entries,
    // )
  }
  #onLociRemoved = (loci: StructureElement.Loci) => {
    // console.debug(
    //   'loci remove',
    //   loci,
    //   this.#plugin.managers.structure.selection.entries,
    // )
  }
  #onLociCleared = () => {
    // console.debug(
    //   'loci clear',
    //   this.#plugin.managers.structure.selection.entries,
    // )
  }
  #onChanged = (params: unknown) => {
    this.anySelection.next(
      this.#plugin.managers.structure.selection.elementCount() > 0,
    )

    this.selectionChanged.next(null)

    // console.debug(
    //   'selection changed',
    //   this.#plugin.managers.structure.selection.entries,
    // )
  }

  ///////////////////////////////
  ///////////////////////////////
  ///////////////////////////////
  ///////////////////////////////
  ///////////////////////////////
  ///////////////////////////////

  toCenter() {
    const canvas3d = this.#plugin.canvas3d
    if (!canvas3d) return

    const durationMs = 200

    if (this.vm.managers.camera.autofitEnabled.value) {
      // move camera with zoom
      if (this.anySelection.value) {
        const boundary = this.#plugin.managers.structure.selection.getBoundary()

        this.#plugin.managers.camera.focusSphere(boundary.sphere, {
          durationMs,
        })
      } else {
        this.#plugin.managers.camera.focusSphere(
          this.#plugin.canvas3d.boundingSphereVisible,
        )
      }
    } else {
      // move camera without changing zoom level
      let center: Vec3
      if (this.anySelection.value) {
        center =
          this.#plugin.managers.structure.selection.getBoundary().sphere.center
      } else {
        const centers = this.vm.managers.structure.entries
          .flatMap((e) => e.models)
          .filter((m) => m.modelVisible && m.structureVisible !== false)
          .map((m) => {
            const loci = StructureElement.Loci.all(m.structure.data!)
            const center = StructureElement.Loci.getBoundary(loci).sphere.center
            return center
          })

        if (centers.length === 0) {
          // center will be 0,0,0 when nothing is visible
          center = Vec3()
        } else {
          const sum = centers.reduce((acc, cur) => Vec3.add(Vec3(), acc, cur))
          center = Vec3.scale(Vec3(), sum, 1 / centers.length)
        }
      }

      canvas3d.camera.center(center, durationMs)
    }
  }

  selectSurroundingResidues(distanceInAngstrom: number) {
    const refs = this.#plugin.managers.structure.selection.entries
      .values()
      .map((entry) => entry.selection)
      .toArray()

    const models = this.vm.managers.structure.entries
      .flatMap((entry) => entry.models)
      .filter((model) => model.modelVisible)

    for (const model of models) {
      const residues = [
        model.protein,
        model.nucleic,
        model.ligand,
        model.lipid,
        model.ion,
        model.water,
      ].flatMap((entity) =>
        entity.chains
          .values()
          .flatMap((chain) => chain.residues)
          .toArray(),
      )

      const surroundings = new Set<VoraResidue>()

      for (const residue of residues) {
        if (residue.selection.state === 'all') continue
        if (surroundings.has(residue)) continue

        for (const ref of refs) {
          if (
            this.vm.managers.structure.isComponentWithinDistance(
              ref,
              residue.component,
              distanceInAngstrom,
            )
          ) {
            surroundings.add(residue)
          }
        }
      }

      const locis = surroundings
        .values()
        .map((residue) => {
          const lociOnComp = Structure.toStructureElementLoci(
            residue.component.data!,
          )

          const lociOnStructure = StructureElement.Loci.remap(
            lociOnComp,
            residue.model.structure.data!,
          )

          return lociOnStructure
        })
        .toArray()

      if (locis.length > 0) {
        this.vm.plugin.managers.interactivity.lociSelects.select({
          loci: locis.reduce((acc, cur) =>
            StructureElement.Loci.union(acc, cur),
          ),
        })
      }
    }

    // deselect original selection
    for (const loci of refs) {
      this.vm.plugin.managers.interactivity.lociSelects.deselect({ loci })
    }
  }

  #toLoci = (selectorOrLoci: StateObjectSelector | Loci) => {
    if (selectorOrLoci instanceof StateObjectSelector) {
      const structure = selectorOrLoci?.data
      if (!structure) return null

      return StructureElement.Loci.all(structure)
    } else {
      return selectorOrLoci
    }
  }

  #normalizeLoci = (loci: Loci) => {
    const { granularity } = this.#plugin.managers.interactivity.props
    return Loci.normalize(
      // loci is bond-loci, when user dblclick on bond like ligand
      loci.kind === 'bond-loci' ? Bond.toStructureElementLoci(loci) : loci,
      granularity,
    ) as StructureElement.Loci
  }

  #levelUpLoci = (baseLoci: StructureElement.Loci) => {
    const curSize = StructureElement.Loci.size(baseLoci)
    function extendTo(level: number, loci: StructureElement.Loci) {
      switch (level) {
        case 1:
          return StructureElement.Loci.extendToWholeResidues(loci)
        case 2:
          return StructureElement.Loci.extendToWholeChains(loci)
        case 3:
          return StructureElement.Loci.extendToWholeEntities(loci)
        default:
          return StructureElement.Loci.extendToWholeModels(loci)
        // return StructureElement.Loci.extendToAllInstances(loci)
      }
    }
    function isExtended(extended: StructureElement.Loci) {
      return StructureElement.Loci.size(extended) > curSize
    }

    let extended: StructureElement.Loci
    let level = 0
    do {
      level = level + 1
      extended = extendTo(level, baseLoci)
    } while (!isExtended(extended) && level < 5)

    return extended
  }
}

type HighlightLabelChangedEvent =
  | { kind: 'empty-loci' }
  | {
      kind: 'element-loci'
      entryName: string
      chain: string
      residue: HighlightResidue
      formalCharge: number
      atom?: HighlightAtom
    }
  | {
      kind: 'bond-loci'
      pair: [
        {
          entryName: string
          chain: string
          residue: HighlightResidue
          formalCharge: number
          atom: HighlightAtom
        },
        {
          entryName: string
          chain: string
          residue: HighlightResidue
          formalCharge: number
          atom: HighlightAtom
        },
      ]
    }

type HighlightResidue = {
  /**
   * @example 'ASP'
   */
  labelCompId: string
  /**
   * @example 800
   */
  authSeqId: number
}

type HighlightAtom = {
  /**
   * 732
   */
  id: number
  /**
   * @example 'C'
   */
  typeSymbol: string
  /**
   * @example 'CA'
   */
  authAtomId: string

  x: number
  y: number
  z: number
}
