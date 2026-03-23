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
import { Bond, StructureElement } from 'molstar/lib/mol-model/structure'
import type { UnitIndex } from 'molstar/lib/mol-model/structure/structure/element/util'
import { EveryLoci, isEmptyLoci, Loci } from 'molstar/lib/mol-model/loci'
import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'
import { BehaviorSubject, Subject } from 'rxjs'
import { Vec3 } from 'molstar/lib/mol-math/linear-algebra'
import { OrderedSet } from 'molstar/lib/mol-data/int'
import type { VoraResidue } from '../structure/entities/VoraResidue'
import { VoraInteractionHighlightLabelManager } from './VoraInteractionHighlightLabelManager'

export class VoraInteractionManager {
  readonly vm: VoraMolstar
  #lastPrimaryClickLoci: Loci | null = null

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

  readonly selectionChanged = new Subject<unknown>()

  readonly anySelection = new BehaviorSubject<boolean>(false)

  readonly highlightLabelManager: VoraInteractionHighlightLabelManager

  constructor(vm: VoraMolstar) {
    this.vm = vm
    this.highlightLabelManager = new VoraInteractionHighlightLabelManager(vm)

    this.#plugin.initialized.then(() => {
      const bi = this.#plugin.behaviors.interaction
      // highlightLociMarkProvider handle highlighting hover target
      // HighlightLabelManager handle hover event
      // bi.hover.subscribe(this.#handleHover)

      bi.click.subscribe(this.#handleClickRaw)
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

      this.setSelectionMode(true)
      this.setGranularity('element')
    })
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

  selectOnly(selector: StateObjectSelector): void
  selectOnly(loci: Loci): void
  selectOnly(selectorOrLoci: StateObjectSelector | Loci) {
    // you should call clearSelections
    // because selectOnly just clear structure that loci based on
    this.clearSelections()

    const loci = this.#toLoci(selectorOrLoci)
    if (loci == null) return
    this.#plugin.managers.interactivity.lociSelects.selectOnly({ loci })
  }

  selectToggle(selector: StateObjectSelector): void
  selectToggle(loci: Loci): void
  selectToggle(selectorOrLoci: StateObjectSelector | Loci) {
    const loci = this.#toLoci(selectorOrLoci)
    if (loci == null) return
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
  highlightOnly(selector: StateObjectSelector): void
  highlightOnly(loci: Loci): void
  highlightOnly(selectorOrLoci: StateObjectSelector | Loci) {
    if (selectorOrLoci instanceof StateObjectSelector) {
      this.#plugin.commands.dispatch(
        PluginCommands.Interactivity.Object.Highlight,
        {
          state: selectorOrLoci.cell!.parent!,
          ref: selectorOrLoci.ref,
        },
      )
      return
    }

    this.#plugin.managers.interactivity.lociHighlights.highlightOnly({
      loci: selectorOrLoci,
    })
  }
  addHighlight(selector: StateObjectSelector) {
    const loci = this.#toLoci(selector)
    if (loci == null) return

    this.#plugin.managers.interactivity.lociHighlights.highlight({
      loci,
    })
  }

  clearHighlights() {
    this.#plugin.commands.dispatch(
      PluginCommands.Interactivity.ClearHighlights,
      {},
    )
  }

  readonly #dblclickTimeout = 200
  #clickTimeoutId: ReturnType<typeof setTimeout> | null = null
  #lastClickedPolymerResidue: VoraResidue | null = null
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

  #handleClick = async (e: InteractivityManager.ClickEvent) => {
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
      return // TERMINATED
    }

    // leftclick
    if (e.button === ButtonsType.Flag.Primary) {
      await this.#hydrateChainsFromLoci(e.current.loci)
      switch (true) {
        case e.modifiers.control && e.modifiers.shift:
          break
        case e.modifiers.shift:
          if (!(await this.#selectPolymerResidueRange(e.current.loci))) {
            const clickedResidue = this.#getClickedPolymerResidue(
              e.current.loci,
            )
            this.#plugin.managers.interactivity.lociSelects.deselectAll()
            this.#plugin.managers.interactivity.lociSelects.selectOnly({
              loci: e.current.loci,
            })
            this.#lastClickedPolymerResidue = clickedResidue
          }
          break
        case e.modifiers.control:
          this.#lastClickedPolymerResidue = this.#getClickedPolymerResidue(
            e.current.loci,
          )
          this.#plugin.managers.interactivity.lociSelects.toggle({
            loci: e.current.loci,
            // without representation.
          })
          break

        default:
          this.#lastClickedPolymerResidue = this.#getClickedPolymerResidue(
            e.current.loci,
          )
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

    // browser back
    if (e.button === ButtonsType.Flag.Forth) {
      return // TERMINATED
    }

    // browser forward
    if (e.button === ButtonsType.Flag.Five) {
      return // TERMINATED
    }
  }

  #handleDblclick = async (e: InteractivityManager.ClickEvent) => {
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
    await this.#hydrateChainsFromLoci(loci)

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

  async #hydrateChainsFromLoci(_rawLoci: Loci) {
    // Chain hydration path is disabled: ensureAllResidues workflow is no longer used.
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

        const residueLoci = residue.toLoci()
        if (residueLoci == null || StructureElement.Loci.isEmpty(residueLoci))
          continue

        for (const ref of refs) {
          if (
            this.vm.managers.structure.isLociWithinDistance(
              ref,
              residueLoci,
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
          const lociOnStructure = residue.toLoci(residue.model.structure.data)
          if (lociOnStructure == null) return undefined

          return lociOnStructure
        })
        .filter((loci) => loci != null)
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

  #logResidueComponentSelectionState = (loci: Loci) => {
    const normalized = this.#normalizeLoci(loci)
    if (normalized.kind !== 'element-loci') return

    const matched = this.vm.managers.structure.entries
      .flatMap((entry) => entry.models)
      .flatMap((model) => [model.protein, model.nucleic])
      .flatMap((entity) =>
        entity.chains
          .values()
          .flatMap((chain) => chain.residues)
          .toArray(),
      )
      .flatMap((residue) => {
        const residueLociOnStructure = residue.toLoci(normalized.structure)
        if (residueLociOnStructure == null) return []

        if (StructureElement.Loci.isEmpty(residueLociOnStructure)) return []
        if (
          !StructureElement.Loci.areIntersecting(
            normalized,
            residueLociOnStructure,
          )
        ) {
          return []
        }

        return [
          {
            model: residue.model.exportName,
            chain: residue.chain.chain,
            residue: `${residue.residue.labelCompId}_${residue.residue.authSeqId}`,
            selectionState: residue.selection.state,
            componentRef:
              residue.component?.cell?.transform.ref ?? residue.component?.ref,
            componentCellState: residue.component?.cell?.state,
          },
        ]
      })

    if (matched.length > 0) {
      console.log(
        '[VoraInteractionManager] residue click -> component select state',
        matched,
      )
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

  #toElementLoci = (loci: Loci) => {
    return (
      loci.kind === 'bond-loci' ? Bond.toStructureElementLoci(loci) : loci
    ) as StructureElement.Loci
  }

  #buildResidueRangeLoci = (residues: VoraResidue[]) => {
    const grouped = new Map<string, VoraResidue[]>()
    for (const residue of residues) {
      const key = residue.model.structure.ref
      const items = grouped.get(key)
      if (items == null) {
        grouped.set(key, [residue])
      } else {
        items.push(residue)
      }
    }

    const locis = [] as StructureElement.Loci[]

    for (const groupedResidues of grouped.values()) {
      const structure = groupedResidues[0]?.model.structure.data
      if (structure == null) continue

      const selectedElements = new Set<number>()
      for (const residue of groupedResidues) {
        for (const element of residue.residue.elements) {
          selectedElements.add(element)
        }
      }

      const elementsPerUnit = [] as {
        unit: (typeof structure.units)[number]
        indices: OrderedSet<UnitIndex>
      }[]

      for (const unit of structure.units) {
        const localIndices = [] as number[]
        for (let index = 0; index < unit.elements.length; index += 1) {
          const element = unit.elements[index]
          if (element != null && selectedElements.has(element)) {
            localIndices.push(index)
          }
        }
        if (localIndices.length === 0) continue
        elementsPerUnit.push({
          unit,
          indices: OrderedSet.ofSortedArray(
            Int32Array.from(localIndices),
          ) as OrderedSet<UnitIndex>,
        })
      }

      if (elementsPerUnit.length === 0) continue
      locis.push(StructureElement.Loci(structure, elementsPerUnit))
    }

    return locis
  }

  #getVisiblePolymerResidues = () => {
    return this.vm.managers.structure.entries
      .flatMap((entry) => entry.models)
      .filter((model) => model.modelVisible)
      .flatMap((model) => [
        ...model.protein.chains.values().toArray(),
        ...model.nucleic.chains.values().toArray(),
      ])
      .filter((chain) => !chain.model.isChainDeleted(chain.chain))
      .flatMap((chain) =>
        chain.residues.filter(
          (residue) => !chain.model.isResidueDeleted(residue.residue),
        ),
      )
  }

  #getClickedPolymerResidue = (rawLoci: Loci) => {
    const loci = this.#toElementLoci(rawLoci)
    if (loci.kind !== 'element-loci') return null

    const firstElementLoci = loci.elements.at(0)
    if (firstElementLoci == null) return null

    let firstLocalIndex: number | undefined
    OrderedSet.forEach(firstElementLoci.indices, (index) => {
      if (firstLocalIndex == null) {
        firstLocalIndex = index
      }
    })
    if (firstLocalIndex == null) return null

    const atomIndex = firstElementLoci.unit.elements[firstLocalIndex]
    if (atomIndex == null) return null

    const model = firstElementLoci.unit.model
    const residueIndex =
      model.atomicHierarchy.residueAtomSegments.index[atomIndex]
    const chainIndex = model.atomicHierarchy.chainAtomSegments.index[atomIndex]
    if (residueIndex == null || chainIndex == null) return null

    const chainId = model.atomicHierarchy.chains.label_asym_id.value(chainIndex)
    const authSeqId =
      model.atomicHierarchy.residues.auth_seq_id.value(residueIndex)
    const labelSeqId =
      model.atomicHierarchy.residues.label_seq_id.value(residueIndex)
    const entryModel = this.vm.managers.structure.entries
      .flatMap((entry) => entry.models)
      .find((modelEntry) => modelEntry.model.data?.id === model.id)
    if (entryModel == null) return null

    const chains = [
      ...entryModel.protein.chains.values().toArray(),
      ...entryModel.nucleic.chains.values().toArray(),
    ]

    for (const chain of chains) {
      if (chain.chain !== chainId) continue
      const residue = chain.residues.find(
        (item) =>
          item.residue.authSeqId === authSeqId &&
          item.residue.labelSeqId === labelSeqId,
      )
      if (residue != null) {
        return residue
      }
    }

    return null
  }

  #selectPolymerResidueRange = async (rawLoci: Loci) => {
    const clickedResidue = this.#getClickedPolymerResidue(rawLoci)
    if (clickedResidue == null) return false

    const anchorResidue = this.#lastClickedPolymerResidue
    this.#lastClickedPolymerResidue = clickedResidue

    if (anchorResidue == null) {
      return false
    }

    const visibleResidues = this.#getVisiblePolymerResidues()
    const anchorIndex = visibleResidues.findIndex(
      (residue) => residue === anchorResidue,
    )
    const clickedIndex = visibleResidues.findIndex(
      (residue) => residue === clickedResidue,
    )
    if (anchorIndex === -1 || clickedIndex === -1) {
      return false
    }

    const [start, end] = [anchorIndex, clickedIndex].sort((a, b) => a - b) as [
      number,
      number,
    ]
    const rangeResidues = visibleResidues.slice(start, end + 1)
    const locis = this.#buildResidueRangeLoci(rangeResidues)
    if (locis.length === 0) {
      return false
    }

    for (const loci of locis) {
      this.#plugin.managers.interactivity.lociSelects.select({ loci })
    }

    return true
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
