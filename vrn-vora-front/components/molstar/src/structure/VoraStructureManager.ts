import { type StateObjectSelector } from 'molstar/lib/mol-state'
import 'molstar/lib/mol-model-formats/structure/mmcif'
import type { Model as MolstarModel } from 'molstar/lib/mol-model/structure/model/model'
import { getFileExtension, getFileName } from '../utils/file'
import { getExtensionFromUrl, getNameFromUrl } from '../utils/url'
import type { VoraMolstar } from '../VoraMolstar'
import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'
import { VoraStructureEntry } from './VoraStructureEntry'
import {
  auditTime,
  BehaviorSubject,
  distinctUntilChanged,
  filter,
  map,
  merge,
  Subject,
  tap,
} from 'rxjs'
import { VoraStructureMeasurementManager } from './VoraStructureMeasurementManager'
import { VoraStructureInteractionManager } from './interaction/VoraStructureInteractionManager'
import { EntryColors } from './Color'
import { Color } from 'molstar/lib/mol-util/color'
import type { Component } from '../types'
import {
  Structure,
  StructureElement,
  to_mmCIF,
} from 'molstar/lib/mol-model/structure'
import { encode_mmCIF_categories } from 'molstar/lib/mol-model/structure/export/mmcif'
import { MolWriter } from 'molstar/lib/mol-io/writer/mol'
import { Mol2Writer } from 'molstar/lib/mol-io/writer/mol2'
import { SdfWriter } from 'molstar/lib/mol-io/writer/sdf'
import type { LigandEncoder } from 'molstar/lib/mol-io/writer/ligand-encoder'
import { CifField } from 'molstar/lib/mol-io/reader/cif/data-model'
import { toTable } from 'molstar/lib/mol-io/reader/cif/schema'
import { CCD_Schema } from 'molstar/lib/mol-io/reader/cif/schema/ccd'
import { Table } from 'molstar/lib/mol-data/db'
import { MmcifFormat } from 'molstar/lib/mol-model-formats/structure/mmcif'
import { ComponentAtom } from 'molstar/lib/mol-model-formats/structure/property/atoms/chem_comp'
import { ComponentBond } from 'molstar/lib/mol-model-formats/structure/property/bonds/chem_comp'
import { VoraStructureSelectionQueries } from './query'
import { PromiseQueue } from '../utils/PromiseQueue'
import { MolScriptBuilder as MS } from 'molstar/lib/mol-script/language/builder'
import {
  StructureSelectionCategory,
  StructureSelectionQuery,
} from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { StructureSelectionFromExpression } from 'molstar/lib/mol-plugin-state/transforms/model'
import {
  createStructureRepresentationParams,
  type StructureRepresentationBuiltInProps,
} from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'
import { StructureRepresentation3D } from 'molstar/lib/mol-plugin-state/transforms/representation'
import { StructureQueryHelper } from 'molstar/lib/mol-plugin-state/helpers/structure-query'
import { StateTransforms } from 'molstar/lib/mol-plugin-state/transforms'
import { ReprProps } from './entities/VoraResidue'
import {
  collectTargetResidues,
  type TargetResiduesOptions,
} from './targetResidues'

export type ProteinNucleicHiddenResidueKey = {
  structureRef: string
  chainId: string
  authSeqId: number
}

export type ResidueReprKey = {
  // Identify a residue across multi-structure sessions.
  structureRef: string
  chainId: string
  authSeqId: number
}

export type AtomReprResidueKey = ResidueReprKey & {
  // Entity component ref to scope atom overlays per entity.
  entityRef: string
}

export type LabelReprResidueKey = ResidueReprKey & {
  // Entity component ref to scope label overlays per entity.
  entityRef: string
}

export type AtomReprKind =
  | 'line'
  | 'stick-very-thin'
  | 'stick-thin'
  | 'stick-medium'
  | 'stick-thick'
  | 'stick-very-thick'
  | 'ball-and-stick'
  | 'spacefill'

export type AtomColorTarget = 'all' | 'carbon'
export type AtomHydrogenMode = 'all' | 'non-polar'

type AtomReprStyle = {
  repr?: AtomReprKind
  color?: Color
  colorTarget?: AtomColorTarget
  hydrogenMode?: AtomHydrogenMode
}

type AtomReprState = AtomReprResidueKey & AtomReprStyle

export type LabelOverlayState = {
  residue: ResidueReprKey[]
  atom: ResidueReprKey[]
}

export type AtomReprOverlayEntry = ResidueReprKey & {
  repr?: AtomReprKind
  color?: Color
  colorTarget?: AtomColorTarget
  hydrogenMode?: AtomHydrogenMode
}

export type AtomReprOverlayState = AtomReprOverlayEntry[]

const chemCompAtomFallbackSchema = {
  comp_id: CCD_Schema.chem_comp_atom.comp_id,
  atom_id: CCD_Schema.chem_comp_atom.atom_id,
  charge: CCD_Schema.chem_comp_atom.charge,
  pdbx_stereo_config: CCD_Schema.chem_comp_atom.pdbx_stereo_config,
}
type ComponentAtomData = NonNullable<
  ReturnType<typeof ComponentAtom.Provider.get>
>

export class VoraStructureManager {
  static readonly INTERACTION_AUDIT_MS = 80

  readonly vm: VoraMolstar
  readonly measurement: VoraStructureMeasurementManager
  readonly interaction: VoraStructureInteractionManager
  readonly entries: VoraStructureEntry[] = []

  get entriesIsPdbOrCif() {
    return this.entries.filter(
      (entry) => entry.format === 'mmcif' || entry.format === 'pdb',
    )
  }

  readonly changed = new Subject<VoraStructureChangedEvent>()
  readonly loading = new BehaviorSubject<boolean>(false)
  readonly chainOnlyMode = new BehaviorSubject<boolean>(false)
  readonly showPolymerGap = new BehaviorSubject<boolean>(false)
  readonly unloadReprOnModelHide = new BehaviorSubject<boolean>(false)
  readonly interactionKeepGlobalInCompareMode = new BehaviorSubject<boolean>(
    true,
  )
  readonly proteinNucleicReprAlpha = new BehaviorSubject<number>(1)
  readonly proteinNucleicCartoonReprAdded = new Subject<void>()

  #entryCreatedCount = 0
  readonly #themeQueue = new PromiseQueue()
  // Separate queue so label rebuild and protein/nucleic transparency rebuild do not cancel each other.
  readonly #labelQueue = new PromiseQueue()
  // Atom representations have independent rebuild queue/state from label and cartoon groups.
  readonly #atomReprQueue = new PromiseQueue()
  // Polymer gap toggle rebuild queue.
  readonly #polymerGapQueue = new PromiseQueue()
  // Residues hidden by tree chain visibility (all entity types).
  readonly #chainHiddenResidues = new Map<string, ResidueReprKey>()
  // Hidden set controlled by Tree visibility interactions (protein/nucleic only).
  readonly #proteinNucleicTreeHiddenResidues = new Map<
    string,
    ProteinNucleicHiddenResidueKey
  >()
  // Hidden set controlled by ProteinNucleicReprButtonGroup off/on actions.
  readonly #proteinNucleicHiddenResidues = new Map<
    string,
    ProteinNucleicHiddenResidueKey
  >()
  readonly #atomReprStyles = new Map<string, AtomReprStyle>()
  readonly #atomReprStyleResidues = new Map<string, AtomReprResidueKey>()
  readonly #atomOverlayComponentRefs = new Map<string, string>()
  readonly #residueLabelResidues = new Map<string, LabelReprResidueKey>()
  readonly #atomLabelResidues = new Map<string, LabelReprResidueKey>()
  // One overlay component per entity for each label level.
  readonly #residueLabelOverlayComponentRefs = new Map<string, string>()
  readonly #atomLabelOverlayComponentRefs = new Map<string, string>()
  #lastAnySelection = false
  #createChainComponents = false
  #createResidueComponents = false

  get createChainComponents() {
    return this.#createChainComponents
  }

  setCreateChainComponents(enabled: boolean) {
    this.#createChainComponents = enabled
    return this.#createChainComponents
  }

  get createResidueComponents() {
    return this.#createResidueComponents
  }

  setCreateResidueComponents(enabled: boolean) {
    this.#createResidueComponents = enabled
    return this.#createResidueComponents
  }

  getIncludedModels() {
    return this.entries
      .flatMap((entry) => entry.models)
      .filter((m) => m.modelVisible)
  }

  getTargetResidues(options: TargetResiduesOptions = {}) {
    return collectTargetResidues(
      this.getIncludedModels(),
      this.vm.managers.interaction.anySelection.value,
      options,
    )
  }

  readonly #perf = {
    changedEvents: 0,
    themeTriggered: 0,
    themeApplied: 0,
    themeSkipped: 0,
    interactionTriggered: 0,
    interactionExecuted: 0,
  }
  readonly #reasonCounts: Record<VoraStructureChangedReason, number> = {
    selection: 0,
    structure: 0,
    'soft-delete': 0,
    repr: 0,
    interaction: 0,
    ui: 0,
    unknown: 0,
  }

  get #plugin() {
    return this.vm.plugin
  }

  getPerfStats() {
    return {
      ...this.#perf,
      reasonCounts: { ...this.#reasonCounts },
      reprBuild: VoraStructureEntry.getReprBuildPerfStats(),
    }
  }

  resetPerfStats() {
    this.#perf.changedEvents = 0
    this.#perf.themeTriggered = 0
    this.#perf.themeApplied = 0
    this.#perf.themeSkipped = 0
    this.#perf.interactionTriggered = 0
    this.#perf.interactionExecuted = 0
    this.#reasonCounts.selection = 0
    this.#reasonCounts.structure = 0
    this.#reasonCounts['soft-delete'] = 0
    this.#reasonCounts.repr = 0
    this.#reasonCounts.interaction = 0
    this.#reasonCounts.ui = 0
    this.#reasonCounts.unknown = 0
    VoraStructureEntry.resetReprBuildPerfStats()
  }

  #logPerfSummaryIfNeeded() {
    if (!import.meta.env.DEV) return

    if (
      this.#perf.interactionTriggered > 0 &&
      this.#perf.interactionTriggered % 50 === 0
    ) {
      console.debug(
        '[VoraStructureManager] interaction perf',
        this.getPerfStats(),
      )
    }
    if (this.#perf.themeTriggered > 0 && this.#perf.themeTriggered % 20 === 0) {
      console.debug('[VoraStructureManager] theme perf', this.getPerfStats())
    }
  }

  #getThemeTargetStructures() {
    const currentStructures =
      this.#plugin.managers.structure.hierarchy.current.structures.filter((s) =>
        this.#plugin.state.data.cells.has(s.cell.transform.ref),
      )

    if (currentStructures.length === 0) return []

    const visibleStructureRefs = new Set(
      this.entries
        .flatMap((entry) => entry.models)
        .filter((model) => model.modelVisible)
        .map((model) => model.structure.ref),
    )

    const visibleTargets = currentStructures.filter((s) =>
      visibleStructureRefs.has(s.cell.transform.ref),
    )
    if (visibleTargets.length === 0) return []

    if (!this.vm.managers.interaction.anySelection.value) return visibleTargets

    const selectedStructureRefs = new Set(
      this.#plugin.managers.structure.hierarchy.selection.structures
        .filter((s) => this.#plugin.state.data.cells.has(s.cell.transform.ref))
        .map((s) => s.cell.transform.ref),
    )

    const selectedTargets = visibleTargets.filter((s) =>
      selectedStructureRefs.has(s.cell.transform.ref),
    )

    return selectedTargets.length > 0 ? selectedTargets : visibleTargets
  }

  constructor(vm: VoraMolstar) {
    this.vm = vm
    this.measurement = new VoraStructureMeasurementManager(this.vm)
    this.interaction = new VoraStructureInteractionManager(this.vm)

    this.vm.plugin.managers.structure.selection.events.changed.subscribe(() => {
      if (this.loading.value) return

      const anySelection =
        this.vm.plugin.managers.structure.selection.elementCount() > 0
      if (!anySelection && !this.#lastAnySelection) return
      for (const entry of this.entries) {
        // this event is also fired when structure is added or removed
        // so we need to check if the entry's structure is still present
        if (entry.data.isOk) entry._refreshSelection()
      }

      this.#lastAnySelection = anySelection
      this.changed.next({ reason: 'selection' })
    })

    merge(
      this.proteinNucleicReprAlpha.pipe(distinctUntilChanged()),
      this.proteinNucleicCartoonReprAdded,
      this.interaction.enabled.pipe(distinctUntilChanged()),
    ).subscribe(() => {
      void this.reapplyProteinNucleicTransparency()
    })

    this.showPolymerGap.pipe(distinctUntilChanged()).subscribe(() => {
      void this.reapplyPolymerGap()
    })
  }

  async reapplyPolymerGap() {
    this.#polymerGapQueue.clear()
    await this.#polymerGapQueue
      .enqueue(async () => {
        const models = this.getIncludedModels()
        if (models.length === 0) return

        for (const model of models) {
          await model.rebuildDefaultRepr({
            protein: { showPolymerGap: this.showPolymerGap.value },
            nucleic: { showPolymerGap: this.showPolymerGap.value },
          })
        }

        await this.reapplyProteinNucleicTransparency()
        await this.reapplyAtomRepresentations()
        await this.reapplyLabels()

        for (const model of models) {
          if (!model.hasDeletedTargets) continue
          await model.reapplyDeletedMaskTheme()
        }

        this.changed.next({ reason: 'repr' })
      })
      .catch(() => {
        // rejected by queue cleared
      })
  }

  addProteinNucleicHiddenResidues(
    residues: Iterable<ProteinNucleicHiddenResidueKey>,
  ) {
    let changed = false
    for (const residue of residues) {
      const key = residueToKey(residue)
      if (this.#proteinNucleicHiddenResidues.has(key)) continue
      this.#proteinNucleicHiddenResidues.set(key, residue)
      changed = true
    }

    return changed
  }

  removeProteinNucleicHiddenResidues(
    residues: Iterable<ProteinNucleicHiddenResidueKey>,
  ) {
    let changed = false
    for (const residue of residues) {
      const key = residueToKey(residue)
      if (!this.#proteinNucleicHiddenResidues.delete(key)) continue
      changed = true
    }

    return changed
  }

  clearProteinNucleicHiddenResidues() {
    if (this.#proteinNucleicHiddenResidues.size === 0) return false
    this.#proteinNucleicHiddenResidues.clear()
    return true
  }

  getProteinNucleicHiddenResidues() {
    return [...this.#proteinNucleicHiddenResidues.values()]
  }

  addProteinNucleicTreeHiddenResidues(
    residues: Iterable<ProteinNucleicHiddenResidueKey>,
  ) {
    let changed = false
    for (const residue of residues) {
      const key = residueToKey(residue)
      if (this.#proteinNucleicTreeHiddenResidues.has(key)) continue
      this.#proteinNucleicTreeHiddenResidues.set(key, residue)
      changed = true
    }
    return changed
  }

  removeProteinNucleicTreeHiddenResidues(
    residues: Iterable<ProteinNucleicHiddenResidueKey>,
  ) {
    let changed = false
    for (const residue of residues) {
      const key = residueToKey(residue)
      if (!this.#proteinNucleicTreeHiddenResidues.delete(key)) continue
      changed = true
    }
    return changed
  }

  addChainHiddenResidues(residues: Iterable<ResidueReprKey>) {
    let changed = false
    for (const residue of residues) {
      const key = residueReprKey(residue)
      if (this.#chainHiddenResidues.has(key)) continue
      this.#chainHiddenResidues.set(key, residue)
      changed = true
    }
    return changed
  }

  removeChainHiddenResidues(residues: Iterable<ResidueReprKey>) {
    let changed = false
    for (const residue of residues) {
      const key = residueReprKey(residue)
      if (!this.#chainHiddenResidues.delete(key)) continue
      changed = true
    }
    return changed
  }

  async reapplyProteinNucleicTransparency() {
    this.#themeQueue.clear()
    await this.#themeQueue
      .enqueue(async () => {
        const exists =
          this.#plugin.managers.structure.hierarchy.current.structures.filter(
            (s) => this.#plugin.state.data.cells.has(s.cell.transform.ref),
          )

        // 1) reset cartoon transparency by alpha for all protein/nucleic.
        await this.#plugin.managers.structure.component.applyTheme(
          {
            action: {
              name: 'transparency',
              params: {
                value: 1 - this.proteinNucleicReprAlpha.value,
              },
            },
            representations: ['cartoon'],
            selection: VoraStructureSelectionQueries.ProteinNucleic,
          },
          exists,
        )

        // 2) rebuild from hidden residue sets and apply full transparency.
        const hiddenResidues = new Map<string, ProteinNucleicHiddenResidueKey>()
        for (const residue of this.#proteinNucleicHiddenResidues.values()) {
          hiddenResidues.set(residueToKey(residue), residue)
        }
        for (const residue of this.#proteinNucleicTreeHiddenResidues.values()) {
          hiddenResidues.set(residueToKey(residue), residue)
        }

        if (hiddenResidues.size > 0) {
          const structureByRef = new Map(
            exists.map((s) => [s.cell.transform.ref, s] as const),
          )

          const grouped = new Map<string, ProteinNucleicHiddenResidueKey[]>()
          for (const residue of hiddenResidues.values()) {
            if (!structureByRef.has(residue.structureRef)) continue

            const bucket = grouped.get(residue.structureRef)
            if (bucket) bucket.push(residue)
            else grouped.set(residue.structureRef, [residue])
          }

          for (const [structureRef, residues] of grouped.entries()) {
            const target = structureByRef.get(structureRef)
            if (!target) continue

            const selection = createHiddenResiduesSelection(residues)
            await this.#plugin.managers.structure.component.applyTheme(
              {
                action: {
                  name: 'transparency',
                  params: { value: 1 },
                },
                representations: ['cartoon'],
                selection,
              },
              [target],
            )
          }
        }

        // Transparency reset can unmask deleted targets; re-apply deleted mask.
        for (const model of this.getIncludedModels()) {
          if (!model.hasDeletedTargets) continue
          await model.reapplyDeletedMaskTheme()
        }

        await this.interaction.clearInteractions().then(() => {
          if (this.interaction.enabled.value)
            return this.interaction.showIncludedLigandsInteractions()
        })
      })
      .catch(() => {
        // rejected by queue cleared
      })
  }

  setAtomReprKind(residues: Iterable<AtomReprResidueKey>, kind?: AtomReprKind) {
    let changed = false

    for (const residue of residues) {
      const key = atomResidueReprKey(residue)
      const prev = this.#atomReprStyles.get(key) ?? {}

      if (prev.repr === kind) continue

      const next: AtomReprStyle = { ...prev, repr: kind }
      if (next.repr == null) delete next.repr

      if (isEmptyAtomReprStyle(next)) {
        this.#atomReprStyles.delete(key)
        this.#atomReprStyleResidues.delete(key)
      } else {
        this.#atomReprStyles.set(key, next)
        this.#atomReprStyleResidues.set(key, residue)
      }

      changed = true
    }

    return changed
  }

  setAtomReprColor(
    residues: Iterable<AtomReprResidueKey>,
    color?: Color,
    colorTarget: AtomColorTarget = 'all',
  ) {
    let changed = false

    for (const residue of residues) {
      const key = atomResidueReprKey(residue)
      const prev = this.#atomReprStyles.get(key) ?? {}

      const sameColor = prev.color === color
      const sameTarget =
        (prev.colorTarget ?? 'all') === colorTarget ||
        (color == null && prev.colorTarget == null)
      if (sameColor && sameTarget) continue

      const next: AtomReprStyle = {
        ...prev,
        color,
        colorTarget: color == null ? undefined : colorTarget,
      }

      if (next.color == null) delete next.color
      if (next.colorTarget == null) delete next.colorTarget

      if (isEmptyAtomReprStyle(next)) {
        this.#atomReprStyles.delete(key)
        this.#atomReprStyleResidues.delete(key)
      } else {
        this.#atomReprStyles.set(key, next)
        this.#atomReprStyleResidues.set(key, residue)
      }

      changed = true
    }

    return changed
  }

  setAtomReprHydrogenMode(
    residues: Iterable<AtomReprResidueKey>,
    hydrogenMode: AtomHydrogenMode,
  ) {
    let changed = false

    for (const residue of residues) {
      const key = atomResidueReprKey(residue)
      const prev = this.#atomReprStyles.get(key) ?? {}
      const normalized = hydrogenMode === 'all' ? undefined : hydrogenMode
      if (prev.hydrogenMode === normalized) continue

      const next: AtomReprStyle = { ...prev, hydrogenMode: normalized }
      if (next.hydrogenMode == null) delete next.hydrogenMode

      if (isEmptyAtomReprStyle(next)) {
        this.#atomReprStyles.delete(key)
        this.#atomReprStyleResidues.delete(key)
      } else {
        this.#atomReprStyles.set(key, next)
        this.#atomReprStyleResidues.set(key, residue)
      }

      changed = true
    }

    return changed
  }

  async applyAtomRepresentations(atomReprs: Iterable<AtomReprState>) {
    const nextStyles = new Map<string, AtomReprStyle>()
    const nextResidues = new Map<string, AtomReprResidueKey>()

    for (const atomRepr of atomReprs) {
      const key = atomResidueReprKey(atomRepr)

      const style: AtomReprStyle = {
        repr: atomRepr.repr,
        color: atomRepr.color,
        colorTarget: atomRepr.color == null ? undefined : atomRepr.colorTarget,
        hydrogenMode:
          atomRepr.hydrogenMode === 'all' ? undefined : atomRepr.hydrogenMode,
      }

      if (style.repr == null) delete style.repr
      if (style.color == null) delete style.color
      if (style.colorTarget == null) delete style.colorTarget
      if (style.hydrogenMode == null) delete style.hydrogenMode

      if (isEmptyAtomReprStyle(style)) continue

      nextStyles.set(key, style)
      nextResidues.set(key, {
        entityRef: atomRepr.entityRef,
        structureRef: atomRepr.structureRef,
        chainId: atomRepr.chainId,
        authSeqId: atomRepr.authSeqId,
      })
    }

    let changed = false

    if (
      this.#atomReprStyles.size !== nextStyles.size ||
      this.#atomReprStyleResidues.size !== nextResidues.size
    ) {
      changed = true
    } else {
      for (const [key, nextStyle] of nextStyles) {
        const prevStyle = this.#atomReprStyles.get(key)
        const prevResidue = this.#atomReprStyleResidues.get(key)
        const nextResidue = nextResidues.get(key)!

        if (
          prevStyle?.repr !== nextStyle.repr ||
          prevStyle?.color !== nextStyle.color ||
          prevStyle?.colorTarget !== nextStyle.colorTarget ||
          prevStyle?.hydrogenMode !== nextStyle.hydrogenMode ||
          prevResidue?.entityRef !== nextResidue.entityRef ||
          prevResidue?.structureRef !== nextResidue.structureRef ||
          prevResidue?.chainId !== nextResidue.chainId ||
          prevResidue?.authSeqId !== nextResidue.authSeqId
        ) {
          changed = true
          break
        }
      }
    }

    if (!changed) return false

    this.#atomReprStyles.clear()
    this.#atomReprStyleResidues.clear()

    for (const [key, style] of nextStyles) {
      this.#atomReprStyles.set(key, style)
    }
    for (const [key, residue] of nextResidues) {
      this.#atomReprStyleResidues.set(key, residue)
    }

    await this.reapplyAtomRepresentations()
    return true
  }

  async reapplyAtomRepresentations() {
    this.#atomReprQueue.clear()
    await this.#atomReprQueue.enqueue(async () => {
      this.vm.managers.camera
        .updateOnPaused((update) => {
          const structures =
            this.#plugin.managers.structure.hierarchy.current.structures.filter(
              (s) => this.#plugin.state.data.cells.has(s.cell.transform.ref),
            )
          const structureByRef = new Map(
            structures.map((s) => [s.cell.transform.ref, s] as const),
          )
          const existingStructureRefs = new Set(structureByRef.keys())

          const entityByRef = new Map<string, Component>()
          for (const entry of this.entries) {
            for (const model of entry.models) {
              for (const entity of model.allEntities) {
                const component = entity.component
                if (component == null) continue
                if (!this.#plugin.state.data.cells.has(component.ref)) continue
                entityByRef.set(component.ref, component)
              }
            }
          }

          // Remove stale style keys if related structure/entity is gone.
          for (const [key, residue] of this.#atomReprStyleResidues.entries()) {
            if (
              existingStructureRefs.has(residue.structureRef) &&
              entityByRef.has(residue.entityRef)
            )
              continue
            this.#atomReprStyleResidues.delete(key)
            this.#atomReprStyles.delete(key)
          }

          // Clear all previous atom overlay components before rebuilding.
          for (const ref of this.#atomOverlayComponentRefs.values()) {
            update.delete(ref)
          }
          this.#atomOverlayComponentRefs.clear()

          const buckets = new Map<
            string,
            {
              entityRef: string
              structureRef: string
              kind: AtomReprKind
              hydrogenMode: AtomHydrogenMode
              residues: AtomReprResidueKey[]
            }
          >()

          for (const [key, style] of this.#atomReprStyles.entries()) {
            if (style.repr == null) continue

            const residue = this.#atomReprStyleResidues.get(key)
            if (!residue) continue
            if (this.#isResidueHidden(residue)) continue
            if (!structureByRef.has(residue.structureRef)) continue
            if (!entityByRef.has(residue.entityRef)) continue

            const hydrogenMode = style.hydrogenMode ?? 'all'
            const bucketKey = atomReprBucketKey(
              residue.entityRef,
              style.repr,
              hydrogenMode,
            )

            const bucket = buckets.get(bucketKey)
            if (bucket) {
              bucket.residues.push(residue)
            } else {
              buckets.set(bucketKey, {
                entityRef: residue.entityRef,
                structureRef: residue.structureRef,
                kind: style.repr,
                hydrogenMode,
                residues: [residue],
              })
            }
          }

          for (const [bucketKey, bucket] of buckets.entries()) {
            const sourceEntity = entityByRef.get(bucket.entityRef)
            const targetStructure = sourceEntity?.data
            if (!targetStructure) continue
            const sourceIsHidden = !!sourceEntity?.cell?.state.isHidden

            const expression = createResidueReprExpression(bucket.residues)
            if (!expression) continue

            const component = update.to(bucket.entityRef).apply(
              StructureSelectionFromExpression,
              {
                label: `Vora Atom Overlay ${bucket.kind}`,
                expression,
              },
              {
                state: { isHidden: sourceIsHidden },
              },
            )

            const reprProps = createAtomReprProps(
              bucket.kind,
              bucket.hydrogenMode,
            )
            const reprParams = createStructureRepresentationParams(
              this.#plugin,
              targetStructure,
              reprProps,
            )
            const repr = component.apply(
              StructureRepresentation3D,
              reprParams,
              {
                state: { isHidden: sourceIsHidden },
              },
            )

            const layers = buildAtomOverpaintLayers(
              targetStructure,
              bucket.residues,
              this.#atomReprStyles,
            )
            if (layers.length > 0) {
              repr.apply(
                StateTransforms.Representation
                  .OverpaintStructureRepresentation3DFromBundle,
                { layers },
              )
            }

            this.#atomOverlayComponentRefs.set(bucketKey, component.ref)
          }
        })
        .catch(() => {
          // rejected by queue cleared
        })
    })
  }

  captureAtomReprOverlayState(): AtomReprOverlayState {
    const entries: AtomReprOverlayEntry[] = []

    for (const [key, style] of this.#atomReprStyles.entries()) {
      const residue = this.#atomReprStyleResidues.get(key)
      if (residue == null) continue

      const normalizedStyle = normalizeAtomReprStyle(style)
      if (isEmptyAtomReprStyle(normalizedStyle)) continue

      entries.push({
        structureRef: residue.structureRef,
        chainId: residue.chainId,
        authSeqId: residue.authSeqId,
        ...normalizedStyle,
      })
    }

    return normalizeAtomReprOverlayState(entries)
  }

  #resolveAtomReprOverlayResidues(
    entry: Pick<ResidueReprKey, 'structureRef' | 'chainId' | 'authSeqId'>,
  ) {
    const resolved = new Map<string, AtomReprResidueKey>()

    for (const structureEntry of this.entries) {
      for (const model of structureEntry.models) {
        if (model.structure.ref !== entry.structureRef) continue
        if (model.isResidueDeletedByKey(entry.chainId, entry.authSeqId))
          continue

        for (const entity of model.allEntities) {
          const entityRef = entity.component?.ref
          if (entityRef == null) continue
          if (!this.#plugin.state.data.cells.has(entityRef)) continue
          if (!entity.chains.has(entry.chainId)) continue

          const residue: AtomReprResidueKey = {
            entityRef,
            structureRef: entry.structureRef,
            chainId: entry.chainId,
            authSeqId: entry.authSeqId,
          }
          resolved.set(atomResidueReprKey(residue), residue)
        }
      }
    }

    return [...resolved.values()]
  }

  async applyAtomReprOverlayState(state: AtomReprOverlayState | undefined) {
    const next = normalizeAtomReprOverlayState(state)
    const current = this.captureAtomReprOverlayState()
    if (atomReprOverlayStateKey(current) === atomReprOverlayStateKey(next)) {
      return
    }

    this.#atomReprStyles.clear()
    this.#atomReprStyleResidues.clear()

    for (const entry of next) {
      const style = normalizeAtomReprStyle({
        repr: entry.repr,
        color: entry.color,
        colorTarget: entry.colorTarget,
        hydrogenMode: entry.hydrogenMode,
      })
      if (isEmptyAtomReprStyle(style)) continue

      const resolvedResidues = this.#resolveAtomReprOverlayResidues(entry)
      for (const residue of resolvedResidues) {
        const key = atomResidueReprKey(residue)
        this.#atomReprStyles.set(key, style)
        this.#atomReprStyleResidues.set(key, residue)
      }
    }

    await this.reapplyAtomRepresentations()
  }

  addResidueLabels(residues: Iterable<LabelReprResidueKey>) {
    let changed = false
    for (const residue of residues) {
      const key = labelResidueReprKey(residue)
      if (this.#residueLabelResidues.has(key)) continue
      this.#residueLabelResidues.set(key, residue)
      changed = true
    }
    return changed
  }

  addAtomLabels(residues: Iterable<LabelReprResidueKey>) {
    let changed = false
    for (const residue of residues) {
      const key = labelResidueReprKey(residue)
      if (this.#atomLabelResidues.has(key)) continue
      this.#atomLabelResidues.set(key, residue)
      changed = true
    }
    return changed
  }

  removeLabels(residues: Iterable<ResidueReprKey>) {
    let changed = false
    for (const residue of residues) {
      for (const [key, value] of this.#residueLabelResidues.entries()) {
        if (
          value.structureRef !== residue.structureRef ||
          value.chainId !== residue.chainId ||
          value.authSeqId !== residue.authSeqId
        )
          continue
        this.#residueLabelResidues.delete(key)
        changed = true
      }
      for (const [key, value] of this.#atomLabelResidues.entries()) {
        if (
          value.structureRef !== residue.structureRef ||
          value.chainId !== residue.chainId ||
          value.authSeqId !== residue.authSeqId
        )
          continue
        this.#atomLabelResidues.delete(key)
        changed = true
      }
    }
    return changed
  }

  clearAllLabels() {
    if (
      this.#residueLabelResidues.size === 0 &&
      this.#atomLabelResidues.size === 0
    )
      return false

    this.#residueLabelResidues.clear()
    this.#atomLabelResidues.clear()
    return true
  }

  captureLabelOverlayState(): LabelOverlayState {
    return {
      residue: normalizeResidueReprKeys(this.#residueLabelResidues.values()),
      atom: normalizeResidueReprKeys(this.#atomLabelResidues.values()),
    }
  }

  async applyLabelOverlayState(state: LabelOverlayState | undefined) {
    const next = normalizeLabelOverlayState(state)
    const current = this.captureLabelOverlayState()
    if (labelOverlayStateKey(current) === labelOverlayStateKey(next)) return

    this.#residueLabelResidues.clear()
    this.#atomLabelResidues.clear()

    for (const residue of next.residue) {
      const resolved = this.#resolveAtomReprOverlayResidues(residue)
      for (const labelResidue of resolved) {
        const labelKey = labelResidueReprKey(labelResidue)
        this.#residueLabelResidues.set(labelKey, labelResidue)
      }
    }
    for (const residue of next.atom) {
      const resolved = this.#resolveAtomReprOverlayResidues(residue)
      for (const labelResidue of resolved) {
        const labelKey = labelResidueReprKey(labelResidue)
        this.#atomLabelResidues.set(labelKey, labelResidue)
      }
    }

    await this.reapplyLabels()
  }

  async reapplyLabels() {
    // Rebuild policy: always clear + rebuild from the current full sets.
    this.#labelQueue.clear()
    await this.#labelQueue.enqueue(async () => {
      this.vm.managers.camera
        .updateOnPaused((update) => {
          const structures =
            this.#plugin.managers.structure.hierarchy.current.structures.filter(
              (s) => this.#plugin.state.data.cells.has(s.cell.transform.ref),
            )
          const structureByRef = new Map(
            structures.map((s) => [s.cell.transform.ref, s] as const),
          )
          const existingRefs = new Set(structureByRef.keys())
          const entityByRef = new Map<string, Component>()
          for (const entry of this.entries) {
            for (const model of entry.models) {
              for (const entity of model.allEntities) {
                const component = entity.component
                if (component == null) continue
                if (!this.#plugin.state.data.cells.has(component.ref)) continue
                entityByRef.set(component.ref, component)
              }
            }
          }

          // Keep state maps clean when structure/entity components changed.
          for (const [key, residue] of this.#residueLabelResidues.entries()) {
            if (
              existingRefs.has(residue.structureRef) &&
              entityByRef.has(residue.entityRef)
            )
              continue
            this.#residueLabelResidues.delete(key)
          }
          for (const [key, residue] of this.#atomLabelResidues.entries()) {
            if (
              existingRefs.has(residue.structureRef) &&
              entityByRef.has(residue.entityRef)
            )
              continue
            this.#atomLabelResidues.delete(key)
          }

          // Drop old overlays first; representation children are removed together.
          for (const ref of this.#residueLabelOverlayComponentRefs.values()) {
            update.delete(ref)
          }
          for (const ref of this.#atomLabelOverlayComponentRefs.values()) {
            update.delete(ref)
          }
          this.#residueLabelOverlayComponentRefs.clear()
          this.#atomLabelOverlayComponentRefs.clear()

          const visibleResidueLabelKeys = Array.from(
            this.#residueLabelResidues.values(),
          ).filter((residue) => !this.#isResidueHidden(residue))
          const visibleAtomLabelKeys = Array.from(
            this.#atomLabelResidues.values(),
          ).filter((residue) => !this.#isResidueHidden(residue))

          const residueBuckets = groupLabelReprKeysByEntity(
            visibleResidueLabelKeys,
          )
          const atomBuckets = groupLabelReprKeysByEntity(visibleAtomLabelKeys)

          // Build one residue-label overlay per entity.
          for (const [entityRef, residues] of residueBuckets.entries()) {
            const structureRef = residues[0]?.structureRef
            if (structureRef == null) continue
            const targetEntity = entityByRef.get(entityRef)
            if (!targetEntity) continue
            const targetStructure =
              structureByRef.get(structureRef)?.cell.obj?.data
            if (!targetStructure) continue
            const expression = createResidueReprExpression(residues)
            if (!expression) continue

            const component = update
              .to(targetEntity.ref)
              .apply(StructureSelectionFromExpression, {
                label: 'Vora Label Overlay Residue',
                expression,
              })

            // Create repr params from plugin defaults to avoid missing/invalid theme params.
            const reprParams = createStructureRepresentationParams(
              this.#plugin,
              targetStructure,
              LabelResidueOverlayReprProps,
            )
            component.apply(StructureRepresentation3D, reprParams)

            this.#residueLabelOverlayComponentRefs.set(entityRef, component.ref)
          }

          // Build one atom-label overlay per entity.
          for (const [entityRef, residues] of atomBuckets.entries()) {
            const structureRef = residues[0]?.structureRef
            if (structureRef == null) continue
            const targetEntity = entityByRef.get(entityRef)
            if (!targetEntity) continue
            const targetStructure =
              structureByRef.get(structureRef)?.cell.obj?.data
            if (!targetStructure) continue
            const expression = createResidueReprExpression(residues)
            if (!expression) continue

            const component = update
              .to(targetEntity.ref)
              .apply(StructureSelectionFromExpression, {
                label: 'Vora Label Overlay Atom',
                expression,
              })

            // Create repr params from plugin defaults to avoid missing/invalid theme params.
            const reprParams = createStructureRepresentationParams(
              this.#plugin,
              targetStructure,
              LabelAtomOverlayReprProps,
            )
            component.apply(StructureRepresentation3D, reprParams)

            this.#atomLabelOverlayComponentRefs.set(entityRef, component.ref)
          }
        })
        .catch(() => {
          // rejected by queue cleared
        })
    })
  }

  #isResidueHidden(residue: ResidueReprKey) {
    const key = residueReprKey(residue)
    return (
      this.#chainHiddenResidues.has(key) ||
      this.#proteinNucleicHiddenResidues.has(key) ||
      this.#isResidueDeleted(residue)
    )
  }

  #isResidueDeleted(residue: ResidueReprKey) {
    const model = this.entries
      .flatMap((entry) => entry.models)
      .find((entryModel) => entryModel.structure.ref === residue.structureRef)
    if (model == null) return false
    return model.isResidueDeletedByKey(residue.chainId, residue.authSeqId)
  }

  isResidueHidden(residue: ResidueReprKey) {
    return this.#isResidueHidden(residue)
  }

  async createEntryFromUrl(url: string) {
    const name = getNameFromUrl(url)
    const ext = getExtensionFromUrl(url)

    const chemExt = convertToChemicalExtension(ext)

    if (name.length === 0 || chemExt == null)
      throw new Error('Invalid URL or unsupported extension: ' + url)

    return await this.#createEntry(url, name, chemExt)
  }

  async createEntryFromFile(file: File) {
    const name = getFileName(file)
    const ext = getFileExtension(file)

    const chemExt = convertToChemicalExtension(ext)

    if (name.length === 0 || chemExt == null)
      throw new Error(
        'Invalid URL or unsupported extension: ' + `${name}.${ext}`,
      )

    const url = URL.createObjectURL(file)
    try {
      return await this.#createEntry(url, name, chemExt)
    } finally {
      // Clean up the object URL after use
      URL.revokeObjectURL(url)
    }
  }

  exportToCif(
    filename: string,
    structures: Array<Component | Structure>,
    categoriesParams: {
      /** Skip provided categories */
      skipCategoryNames?: Set<string>
      /** If defined, include only specified categories */
      includedCategoryNames?: Set<string>
      /** If true, copy all categories present in an input mmCIF file */
      copyAllCategories?: boolean
      /** If enabled, keep atom_site.id from the input data, otherwise use 1-based index of atom */
      doNotReindexAtomSiteId?: boolean
      /** List of custom properties to include */

      extensions?: {
        /**
         * If specified, includes molstar_bond_site category with explicit bonds based on atom_site.id.
         * Forces doNotReindexAtomSiteId to true.
         * Note: This is not a standard mmCIF category and is currently specific to Mol*.
         */
        molstar_bond_site?: boolean
      }
    } = {},
  ) {
    filename = filename.trim().replaceAll(' ', '_')

    const structureData = structures.map((structure) =>
      (structure as Component).ref != null
        ? (structure as Component).data!
        : (structure as Structure),
    )

    const str = to_mmCIF(filename, structureData, false, {
      doNotReindexAtomSiteId: true,
      skipCategoryNames: new Set(
        // TODO
        // These categories cause issues.
        // Only data for Chain A is exported from multi-chain structures to these categories.
        ['struct_conf', 'struct_conn', 'struct_sheet_range'],
      ),
      copyAllCategories: false,
      ...categoriesParams,
    }) as string

    // https://en.wikipedia.org/wiki/Macromolecular_Crystallographic_Information_File
    const file = new File([str], `${filename}.cif`, {
      type: 'chemical/x-mmcif',
    })

    return file
  }

  #exportToLigandFormat(
    filename: string,
    structure: Component,
    format: 'mol' | 'mol2' | 'sdf',
    sourceModel?: MolstarModel,
  ) {
    filename = filename.trim().replaceAll(' ', '_')

    const exportedStructure = structure.data
    if (exportedStructure == null) {
      throw new Error('No structure data available for export')
    }
    if (exportedStructure.models.length !== 1) {
      throw new Error(
        'MOL/MOL2/SDF export supports only single-model structures',
      )
    }

    const model = exportedStructure.models[0]!
    const componentSourceModel = sourceModel ?? model
    const atomData = this.#getComponentAtomData(componentSourceModel)
    const bondData = ComponentBond.Provider.get(componentSourceModel)
    if (atomData == null || bondData == null) {
      throw new Error(
        'Chemical component data is not available for this export target',
      )
    }

    const encoder = (() => {
      switch (format) {
        case 'mol':
          return MolWriter.createEncoder({
            encoderName: 'mol*',
            hydrogens: true,
          })
        case 'mol2':
          return Mol2Writer.createEncoder({
            encoderName: 'mol*',
            hydrogens: true,
          })
        case 'sdf':
          return SdfWriter.createEncoder({
            encoderName: 'mol*',
            hydrogens: true,
          })
      }
    })() as LigandEncoder

    encoder.startDataBlock()
    encoder.setComponentAtomData(atomData)
    encoder.setComponentBondData(bondData)
    encode_mmCIF_categories(encoder, exportedStructure, {
      copyAllCategories: false,
    })
    encoder.encode()

    const content = encoder.getData()
    const metadata = {
      mol: {
        extension: 'mol',
        mimeType: 'chemical/x-mdl-molfile',
      },
      mol2: {
        extension: 'mol2',
        mimeType: 'chemical/x-mol2',
      },
      sdf: {
        extension: 'sdf',
        mimeType: 'chemical/x-mdl-sdfile',
      },
    }[format]

    return new File([content], `${filename}.${metadata.extension}`, {
      type: metadata.mimeType,
    })
  }

  #getComponentAtomData(model: MolstarModel): ComponentAtomData | undefined {
    const provided = ComponentAtom.Provider.get(model)
    if (provided != null) return provided

    const frame = MmcifFormat.is(model.sourceData)
      ? model.sourceData.data.frame
      : undefined
    const chemCompAtomCategory = frame?.categories.chem_comp_atom
    if (
      chemCompAtomCategory == null ||
      typeof chemCompAtomCategory !== 'object' ||
      !('rowCount' in chemCompAtomCategory)
    ) {
      return undefined
    }

    const compId = chemCompAtomCategory.getField('comp_id')
    const atomId = chemCompAtomCategory.getField('atom_id')
    const charge =
      chemCompAtomCategory.getField('charge') ??
      CifField.ofNumbers(new Int32Array(chemCompAtomCategory.rowCount))
    const stereoConfig = chemCompAtomCategory.getField('pdbx_stereo_config')
    if (compId == null || atomId == null || stereoConfig == null) {
      return undefined
    }

    const data = Table.pick(
      toTable(chemCompAtomFallbackSchema, {
        rowCount: chemCompAtomCategory.rowCount,
        name: chemCompAtomCategory.name,
        fieldNames: ['comp_id', 'atom_id', 'charge', 'pdbx_stereo_config'],
        getField(name) {
          switch (name) {
            case 'comp_id':
              return compId
            case 'atom_id':
              return atomId
            case 'charge':
              return charge
            case 'pdbx_stereo_config':
              return stereoConfig
            default:
              return undefined
          }
        },
      }),
      chemCompAtomFallbackSchema,
      (i) => model.properties.chemicalComponentMap.has(compId.str(i)),
    ) as unknown as ComponentAtomData['data']
    if (data._rowCount === 0) return undefined

    const entries = ComponentAtom.getEntriesFromChemCompAtom(
      data as unknown as Parameters<
        typeof ComponentAtom.getEntriesFromChemCompAtom
      >[0],
    )
    const value: ComponentAtomData = { data, entries }
    ComponentAtom.Provider.set(model, value)
    return value
  }

  canExportChemicalFormat(sourceModel?: MolstarModel) {
    if (sourceModel == null) return false
    return (
      this.#getComponentAtomData(sourceModel) != null &&
      ComponentBond.Provider.get(sourceModel) != null
    )
  }

  exportToMol(
    filename: string,
    structure: Component,
    sourceModel?: MolstarModel,
  ) {
    return this.#exportToLigandFormat(filename, structure, 'mol', sourceModel)
  }

  exportToMol2(
    filename: string,
    structure: Component,
    sourceModel?: MolstarModel,
  ) {
    return this.#exportToLigandFormat(filename, structure, 'mol2', sourceModel)
  }

  exportToSdf(
    filename: string,
    structure: Component,
    sourceModel?: MolstarModel,
  ) {
    return this.#exportToLigandFormat(filename, structure, 'sdf', sourceModel)
  }

  async #applyEntryDefaultPolymerColor(
    entry: VoraStructureEntry,
    colorHex: `#${string}`,
  ) {
    const polymerModels = entry.models.filter(
      (model) => model.protein.chains.size > 0 || model.nucleic.chains.size > 0,
    )
    if (polymerModels.length === 0) return

    const modelRefs = new Set(polymerModels.map((model) => model.structure.ref))
    const targets =
      this.#plugin.managers.structure.hierarchy.current.structures.filter(
        (structure) =>
          this.#plugin.state.data.cells.has(structure.cell.transform.ref) &&
          modelRefs.has(structure.cell.transform.ref),
      )

    if (targets.length > 0) {
      await this.#plugin.managers.structure.component.applyTheme(
        {
          action: {
            name: 'color',
            params: { color: Color.fromHexStyle(colorHex) },
          },
          representations: ['cartoon'],
          selection: VoraStructureSelectionQueries.ProteinNucleic,
        },
        targets,
      )
    }

    for (const model of polymerModels) {
      model.rememberAllVisiblePolymerCartoonColor(colorHex)
    }
  }

  async #createEntry(
    url: string,
    label: string,
    format: ReturnType<typeof convertToChemicalExtension>,
  ) {
    // make data label unique
    label = makeLabelOnDuplicate(
      label,
      this.entries.map((e) => e.data.obj?.label ?? ''),
    )

    this.loading.next(true)
    try {
      const data = (await this.#plugin.builders.data.download(
        { url, label },
        { state: { isGhost: true }, tags: [] },
      )) as StateObjectSelector<PluginStateObject.Data.String>

      const colorHex = EntryColors.at(
        this.#entryCreatedCount % EntryColors.length,
      )! as `#${string}`
      this.#entryCreatedCount += 1
      const entry = await VoraStructureEntry.create(
        this.vm,
        data,
        format,
        Color.fromHexStyle(colorHex),
      )
      this.entries.push(entry)

      await entry.buildDefaultRepr({
        ligand: {
          simplified: false,
          targetResidues: this.getTargetResidues({
            scope: 'all',
            entityTypes: ['ligand'],
          }),
        },
        water: {
          simplified: false,
          targetResidues: this.getTargetResidues({
            scope: 'all',
            entityTypes: ['water'],
          }),
        },
        ion: {
          simplified: false,
          targetResidues: this.getTargetResidues({
            scope: 'all',
            entityTypes: ['ion'],
          }),
        },
      })
      await this.#applyEntryDefaultPolymerColor(entry, colorHex)

      // camera auto fit이 entry 생성과 동시에 여러 번 호출되는 것을 방지하기 위해, entry 생성 후 한 번만 호출하도록 변경
      this.changed.next({ reason: 'structure' })
      requestAnimationFrame(() => {
        void (async () => {
          await this.reapplyProteinNucleicTransparency()
          await this.reapplyAtomRepresentations()
        })()
      })

      return entry
    } finally {
      this.loading.next(false)
    }
  }

  isComponentWithinDistance(
    ref: StructureElement.Loci,
    component: Component,
    radius: number, // 검색 반경 (Angstrom)
  ) {
    return this.#isStructureWithinDistance(ref, component.data!, radius)
  }

  isLociWithinDistance(
    ref: StructureElement.Loci,
    loci: StructureElement.Loci,
    radius: number,
  ) {
    const structure = StructureElement.Loci.toStructure(loci)
    return this.#isStructureWithinDistance(ref, structure, radius)
  }

  #isStructureWithinDistance(
    ref: StructureElement.Loci,
    structure: Structure,
    radius: number, // 검색 반경 (Angstrom)
  ) {
    const targetLoci = Structure.toStructureElementLoci(structure)

    // comparing intersection must be in the same model
    if (
      ref.structure.model.id === structure.model.id &&
      StructureElement.Loci.areIntersecting(ref, targetLoci)
    )
      return true

    const refStructure = StructureElement.Loci.toStructure(ref)
    for (const unit of refStructure.units) {
      const { conformation } = unit
      const elements = unit.elements

      for (let i = 0; i < elements.length; i++) {
        const e = elements[i]!
        const x = conformation.x(e)
        const y = conformation.y(e)
        const z = conformation.z(e)

        // structure 내에 radius 이내의 원자가 있는지 확인
        if (structure.lookup3d.check(x, y, z, radius)) return true
      }
    }

    return false
  }
}

export type VoraStructureChangedReason =
  | 'selection'
  | 'structure'
  | 'soft-delete'
  | 'repr'
  | 'interaction'
  | 'ui'
  | 'unknown'

export type VoraStructureChangedEvent = {
  reason: VoraStructureChangedReason
}

function residueToKey(residue: ProteinNucleicHiddenResidueKey) {
  return `${residue.structureRef}:${residue.chainId}:${residue.authSeqId}`
}

function residueReprKey(residue: ResidueReprKey) {
  return `${residue.structureRef}:${residue.chainId}:${residue.authSeqId}`
}

function atomResidueReprKey(residue: AtomReprResidueKey) {
  return `${residue.entityRef}:${residue.structureRef}:${residue.chainId}:${residue.authSeqId}`
}

function labelResidueReprKey(residue: LabelReprResidueKey) {
  return `${residue.entityRef}:${residue.structureRef}:${residue.chainId}:${residue.authSeqId}`
}

function atomReprBucketKey(
  entityRef: string,
  kind: AtomReprKind,
  hydrogenMode: AtomHydrogenMode,
) {
  return `${entityRef}:${kind}:${hydrogenMode}`
}

function isEmptyAtomReprStyle(style: AtomReprStyle) {
  return (
    style.repr == null &&
    style.color == null &&
    style.colorTarget == null &&
    style.hydrogenMode == null
  )
}

function groupLabelReprKeysByEntity(keys: Iterable<LabelReprResidueKey>) {
  // Bucket by entity so each entity gets one overlay component per label level.
  const grouped = new Map<string, LabelReprResidueKey[]>()
  for (const key of keys) {
    const bucket = grouped.get(key.entityRef)
    if (bucket) bucket.push(key)
    else grouped.set(key.entityRef, [key])
  }
  return grouped
}

function normalizeAtomReprStyle(
  style: AtomReprStyle | undefined,
): AtomReprStyle {
  const normalized: AtomReprStyle = {}
  if (style?.repr != null) normalized.repr = style.repr
  if (style?.color != null) normalized.color = style.color

  if (style?.color != null && style.colorTarget === 'carbon') {
    normalized.colorTarget = 'carbon'
  }
  if (style?.hydrogenMode != null && style.hydrogenMode !== 'all') {
    normalized.hydrogenMode = style.hydrogenMode
  }

  return normalized
}

function compareResidueReprKey(a: ResidueReprKey, b: ResidueReprKey) {
  if (a.structureRef !== b.structureRef) {
    return a.structureRef.localeCompare(b.structureRef)
  }
  if (a.chainId !== b.chainId) {
    return a.chainId.localeCompare(b.chainId)
  }
  return a.authSeqId - b.authSeqId
}

function normalizeResidueReprKeys(
  residues: Iterable<ResidueReprKey> | undefined,
) {
  if (residues == null) return [] as ResidueReprKey[]

  const deduped = new Map<string, ResidueReprKey>()
  for (const residue of residues) {
    const key = residueReprKey(residue)
    deduped.set(key, {
      structureRef: residue.structureRef,
      chainId: residue.chainId,
      authSeqId: residue.authSeqId,
    })
  }

  return [...deduped.values()].sort(compareResidueReprKey)
}

function normalizeLabelOverlayState(state: LabelOverlayState | undefined) {
  return {
    residue: normalizeResidueReprKeys(state?.residue),
    atom: normalizeResidueReprKeys(state?.atom),
  } satisfies LabelOverlayState
}

function labelOverlayStateKey(state: LabelOverlayState) {
  return [
    state.residue.map(residueReprKey).join(','),
    state.atom.map(residueReprKey).join(','),
  ].join('|')
}

function compareAtomReprOverlayEntry(
  a: AtomReprOverlayEntry,
  b: AtomReprOverlayEntry,
) {
  const residueCmp = compareResidueReprKey(a, b)
  if (residueCmp !== 0) return residueCmp

  const reprA = a.repr ?? ''
  const reprB = b.repr ?? ''
  if (reprA !== reprB) return reprA.localeCompare(reprB)

  const colorA = a.color ?? -1
  const colorB = b.color ?? -1
  if (colorA !== colorB) return colorA - colorB

  const colorTargetA = a.colorTarget ?? ''
  const colorTargetB = b.colorTarget ?? ''
  if (colorTargetA !== colorTargetB) {
    return colorTargetA.localeCompare(colorTargetB)
  }

  const hydrogenModeA = a.hydrogenMode ?? ''
  const hydrogenModeB = b.hydrogenMode ?? ''
  return hydrogenModeA.localeCompare(hydrogenModeB)
}

function normalizeAtomReprOverlayState(
  state: AtomReprOverlayState | undefined,
): AtomReprOverlayState {
  if (state == null) return [] as AtomReprOverlayState

  const deduped = new Map<string, AtomReprOverlayEntry>()
  for (const entry of state) {
    const residue: ResidueReprKey = {
      structureRef: entry.structureRef,
      chainId: entry.chainId,
      authSeqId: entry.authSeqId,
    }
    const style = normalizeAtomReprStyle(entry)
    if (isEmptyAtomReprStyle(style)) continue

    const key = residueReprKey(residue)
    deduped.set(key, {
      ...residue,
      ...style,
    })
  }

  return [...deduped.values()].sort(compareAtomReprOverlayEntry)
}

function atomReprOverlayStateKey(state: AtomReprOverlayState) {
  return state
    .map((entry) =>
      [
        residueReprKey(entry),
        entry.repr ?? '',
        entry.color ?? '',
        entry.colorTarget ?? '',
        entry.hydrogenMode ?? '',
      ].join(':'),
    )
    .join('|')
}

function groupResidueReprKeysByStructure(keys: Iterable<ResidueReprKey>) {
  // Bucket by structure so each structure gets one overlay component per label level.
  const grouped = new Map<string, ResidueReprKey[]>()
  for (const key of keys) {
    const bucket = grouped.get(key.structureRef)
    if (bucket) bucket.push(key)
    else grouped.set(key.structureRef, [key])
  }
  return grouped
}

function createChainTestExpression(chainId: string) {
  return MS.core.rel.eq([
    MS.struct.atomProperty.macromolecular.label_asym_id(),
    chainId,
  ])
}

function createResidueReprExpression(residues: ResidueReprKey[]) {
  if (residues.length === 0) return undefined

  // Build a union expression of residue predicates.
  const residueExpressions = residues.map((r) =>
    MS.struct.generator.atomGroups({
      'chain-test': createChainTestExpression(r.chainId),
      'residue-test': MS.core.rel.eq([
        MS.struct.atomProperty.macromolecular.auth_seq_id(),
        r.authSeqId,
      ]),
    }),
  )

  return residueExpressions.length === 1
    ? residueExpressions[0]
    : MS.struct.combinator.merge(residueExpressions)
}

function createResidueCarbonExpression(residues: ResidueReprKey[]) {
  if (residues.length === 0) return undefined

  // Carbon-only expression for per-residue overpaint layers.
  const residueExpressions = residues.map((r) =>
    MS.struct.generator.atomGroups({
      'chain-test': createChainTestExpression(r.chainId),
      'residue-test': MS.core.rel.eq([
        MS.struct.atomProperty.macromolecular.auth_seq_id(),
        r.authSeqId,
      ]),
      'atom-test': MS.core.set.has([MS.set('C'), MS.acp('elementSymbol')]),
    }),
  )

  return residueExpressions.length === 1
    ? residueExpressions[0]
    : MS.struct.combinator.merge(residueExpressions)
}

function createAtomReprProps(
  kind: AtomReprKind,
  hydrogenMode: AtomHydrogenMode,
): StructureRepresentationBuiltInProps {
  const props: StructureRepresentationBuiltInProps = structuredClone(
    (() => {
      switch (kind) {
        case 'line':
          return ReprProps.Line
        case 'stick-very-thin':
          return ReprProps.StickVeryThin
        case 'stick-thin':
          return ReprProps.StickThin
        case 'stick-medium':
          return ReprProps.StickMedium
        case 'stick-thick':
          return ReprProps.StickThick
        case 'stick-very-thick':
          return ReprProps.StickVeryThick
        case 'ball-and-stick':
          return ReprProps.BallAndStick
        case 'spacefill':
          return ReprProps.CPK
      }
    })(),
  )

  const useNonPolar = hydrogenMode === 'non-polar'
  props.typeParams = {
    ...(props.typeParams ?? {}),
    ignoreHydrogens: useNonPolar,
    ignoreHydrogensVariant: useNonPolar ? 'non-polar' : 'all',
  }

  return props
}

function buildAtomOverpaintLayers(
  structure: Structure,
  residues: AtomReprResidueKey[],
  styles: Map<string, AtomReprStyle>,
) {
  const groupedByColor = new Map<
    string,
    {
      color: Color
      target: AtomColorTarget
      residues: ResidueReprKey[]
    }
  >()

  for (const residue of residues) {
    const style = styles.get(atomResidueReprKey(residue))
    if (style?.color == null) continue

    const target = style.colorTarget ?? 'all'
    const key = `${style.color}:${target}`
    const group = groupedByColor.get(key)
    if (group) {
      group.residues.push(residue)
    } else {
      groupedByColor.set(key, {
        color: style.color,
        target,
        residues: [residue],
      })
    }
  }

  const layers: Array<{ bundle: any; color: Color; clear: boolean }> = []
  for (const group of groupedByColor.values()) {
    const expression =
      group.target === 'carbon'
        ? createResidueCarbonExpression(group.residues)
        : createResidueReprExpression(group.residues)
    if (!expression) continue

    const { selection } = StructureQueryHelper.createAndRun(
      structure,
      expression,
    )
    const bundle = StructureElement.Bundle.fromSelection(selection)
    layers.push({
      bundle,
      color: group.color,
      clear: false,
    })
  }

  return layers
}

function createHiddenResiduesSelection(
  residues: ProteinNucleicHiddenResidueKey[],
) {
  const residueSelections = residues.map((r) =>
    MS.struct.generator.atomGroups({
      'chain-test': createChainTestExpression(r.chainId),
      'residue-test': MS.core.rel.eq([
        MS.struct.atomProperty.macromolecular.auth_seq_id(),
        r.authSeqId,
      ]),
    }),
  )

  const expression =
    residueSelections.length === 1
      ? residueSelections[0]!
      : MS.struct.combinator.merge(residueSelections)

  return StructureSelectionQuery(
    'Hidden Protein/Nucleic Residues',
    expression,
    {
      category: StructureSelectionCategory.Type,
    },
  )
}

const LabelResidueOverlayReprProps: StructureRepresentationBuiltInProps = {
  // Label text on residue center.
  type: 'label',
  typeParams: {
    level: 'residue',
  },
}

const LabelAtomOverlayReprProps: StructureRepresentationBuiltInProps = {
  // Label text on atom level.
  type: 'label',
  typeParams: {
    level: 'element',
  },
}

function convertToChemicalExtension(ext: string) {
  switch (ext.toLowerCase()) {
    case 'cif':
      return 'mmcif'
    case 'pdb':
      return 'pdb'
    case 'sdf':
      return 'sdf'
    default:
      throw null
  }
}

function makeLabelOnDuplicate(label: string, existingLabels: string[]) {
  if (!existingLabels.includes(label)) return label

  let counter = 1
  let newLabel = `${label} (${counter})`
  while (existingLabels.includes(newLabel)) {
    counter++
    newLabel = `${label} (${counter})`
  }
  return newLabel
}
