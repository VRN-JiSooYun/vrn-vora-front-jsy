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

const chemCompAtomFallbackSchema = {
  comp_id: CCD_Schema.chem_comp_atom.comp_id,
  atom_id: CCD_Schema.chem_comp_atom.atom_id,
  charge: CCD_Schema.chem_comp_atom.charge,
  pdbx_stereo_config: CCD_Schema.chem_comp_atom.pdbx_stereo_config,
}
type ComponentAtomData = NonNullable<ReturnType<typeof ComponentAtom.Provider.get>>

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
  readonly interactionKeepGlobalInCompareMode = new BehaviorSubject<boolean>(true)
  readonly proteinNucleicReprAlpha = new BehaviorSubject<number>(1)
  readonly proteinNucleicCartoonReprAdded = new Subject<void>()

  #entryCreatedCount = 0
  #lastAnySelection = false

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

    if (this.#perf.interactionTriggered > 0 && this.#perf.interactionTriggered % 50 === 0) {
      console.debug('[VoraStructureManager] interaction perf', this.getPerfStats())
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

    const reasons$ = this.changed.pipe(
      map((event) => {
        const reason = event.reason
        this.#perf.changedEvents += 1
        this.#reasonCounts[reason] += 1

        if (reason === 'unknown' && import.meta.env.DEV) {
          // reason 미지정 호출 경로를 찾기 위한 가드 로그
          console.warn(
            '[VoraStructureManager] changed event reason is unknown. Migrate caller to explicit reason.',
            event,
          )
        }

        return reason
      }),
    )

    const themeQueue = new PromiseQueue()
    let lastThemeKey = ''
    let hasAppliedNonZeroTransparency = false
    let pendingThemeWhileLoading = false

    const enqueueThemeUpdate = () => {
      themeQueue.clear()

      themeQueue
        .enqueue(async () => {
          const exists = this.#getThemeTargetStructures()
          if (exists.length === 0) {
            this.#perf.themeSkipped += 1
            return
          }

          const transparency = 1 - this.proteinNucleicReprAlpha.value
          const structureRefs = exists
            .map((s) => s.cell.transform.ref)
            .sort()
            .join(',')
          const themeKey = `${transparency}|${structureRefs}`

          // Transparency 0 is the default visual state for cartoon.
          // Skip the initial no-op pass to avoid expensive rebuild on huge structures.
          if (transparency === 0 && !hasAppliedNonZeroTransparency) {
            lastThemeKey = themeKey
            this.#perf.themeSkipped += 1
            return
          }

          // Skip redundant theme re-application when alpha and target structures are unchanged.
          if (themeKey === lastThemeKey) {
            this.#perf.themeSkipped += 1
            return
          }
          lastThemeKey = themeKey

          await this.#plugin.managers.structure.component.applyTheme(
            {
              action: {
                name: 'transparency',
                params: {
                  value: transparency,
                },
              },
              representations: ['cartoon'],
              selection: VoraStructureSelectionQueries.ProteinNucleic,
            },
            exists,
          )
          for (const model of this.entries.flatMap((entry) => entry.models)) {
            await model.reapplyDeletedMaskTheme()
          }
          hasAppliedNonZeroTransparency = transparency > 0
          this.#perf.themeApplied += 1
        })
        .catch(() => {
          // rejected by queue cleared
        })
    }

    merge(
      reasons$.pipe(
        filter((reason) => {
          return reason === 'structure' || reason === 'repr'
        }),
      ),
      this.proteinNucleicReprAlpha.pipe(distinctUntilChanged(), map(() => 'alpha')),
      this.proteinNucleicCartoonReprAdded.pipe(map(() => 'cartoon')),
    )
      .pipe(
        tap(() => {
          this.#perf.themeTriggered += 1
          this.#logPerfSummaryIfNeeded()
        }),
      )
      .subscribe(() => {
        if (this.loading.value) {
          pendingThemeWhileLoading = true
          return
        }
        enqueueThemeUpdate()
      })

    const interactionQueue = new PromiseQueue()
    let pendingInteractionWhileLoading = false
    const enqueueInteractionUpdate = () => {
      interactionQueue.clear()

      interactionQueue
        .enqueue(async () => {
          this.#perf.interactionExecuted += 1
          await this.interaction.clearInteractions().then(() => {
            if (this.interaction.enabled.value)
              return this.interaction.showIncludedLigandsInteractions()
          })
        })
        .catch(() => {
          // rejected by queue cleared
        })
    }

    merge(
      reasons$.pipe(
        filter((reason) => {
          return (
            reason === 'selection' ||
            reason === 'structure' ||
            reason === 'interaction'
          )
        }),
      ),
      this.interaction.enabled.pipe(
        distinctUntilChanged(),
        map(() => 'interaction-enabled'),
      ),
    )
      .pipe(
        tap(() => {
          this.#perf.interactionTriggered += 1
          this.#logPerfSummaryIfNeeded()
        }),
        auditTime(VoraStructureManager.INTERACTION_AUDIT_MS),
      )
      .subscribe(() => {
        if (this.loading.value) {
          pendingInteractionWhileLoading = true
          return
        }
        enqueueInteractionUpdate()
      })

    this.loading.pipe(distinctUntilChanged()).subscribe((isLoading) => {
      if (isLoading) return

      if (pendingThemeWhileLoading) {
        pendingThemeWhileLoading = false
        enqueueThemeUpdate()
      }

      if (pendingInteractionWhileLoading) {
        pendingInteractionWhileLoading = false
        enqueueInteractionUpdate()
      }
    })

    const reprQueue = new PromiseQueue()
    this.showPolymerGap.pipe(distinctUntilChanged()).subscribe(() => {
      if (this.loading.value) return

      reprQueue.clear()
      reprQueue
        .enqueue(async () => {
          for (const entry of this.entries) {
            for (const model of entry.models) {
              // Dash(Polymer Gap) 토글은 현재 include(visible) 모델에만 적용
              // hidden 모델은 사용자가 다시 include 할 때 기존 상태를 유지한다.
              if (!model.modelVisible) continue
              await model.rebuildDefaultRepr()
            }
          }
          this.changed.next({ reason: 'repr' })
        })
        .catch(() => {
          // rejected by queue cleared
        })
    })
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
    structures: Component[],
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

    const str = to_mmCIF(
      filename,
      structures.map((s) => s.data!),
      false,
      {
        doNotReindexAtomSiteId: true,
        skipCategoryNames: new Set(
          // TODO
          // These categories cause issues.
          // Only data for Chain A is exported from multi-chain structures to these categories.
          ['struct_conf', 'struct_conn', 'struct_sheet_range'],
        ),
        copyAllCategories: false,
        ...categoriesParams,
      },
    ) as string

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
      throw new Error('MOL/MOL2/SDF export supports only single-model structures')
    }

    const model = exportedStructure.models[0]!
    const componentSourceModel = sourceModel ?? model
    const atomData = this.#getComponentAtomData(componentSourceModel)
    const bondData = ComponentBond.Provider.get(componentSourceModel)
    if (atomData == null || bondData == null) {
      throw new Error('Chemical component data is not available for this export target')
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

    const frame = MmcifFormat.is(model.sourceData) ? model.sourceData.data.frame : undefined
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
      data as unknown as Parameters<typeof ComponentAtom.getEntriesFromChemCompAtom>[0],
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

  exportToMol(filename: string, structure: Component, sourceModel?: MolstarModel) {
    return this.#exportToLigandFormat(filename, structure, 'mol', sourceModel)
  }

  exportToMol2(filename: string, structure: Component, sourceModel?: MolstarModel) {
    return this.#exportToLigandFormat(filename, structure, 'mol2', sourceModel)
  }

  exportToSdf(filename: string, structure: Component, sourceModel?: MolstarModel) {
    return this.#exportToLigandFormat(filename, structure, 'sdf', sourceModel)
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

      const color = EntryColors.at(
        this.#entryCreatedCount % EntryColors.length,
      )!
      this.#entryCreatedCount += 1
      const entry = await VoraStructureEntry.create(
        this.vm,
        data,
        format,
        Color.fromHexStyle(color),
      )
      this.entries.push(entry)

      this.changed.next({ reason: 'structure' })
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
    const compLoci = Structure.toStructureElementLoci(component.data!)

    // comparing intersection must be in the same model
    if (
      ref.structure.model.id === component.data!.model.id &&
      StructureElement.Loci.areIntersecting(ref, compLoci)
    )
      return true

    const refStructure = StructureElement.Loci.toStructure(ref)
    for (const unit of refStructure.units) {
      const { conformation } = unit
      const elements = unit.elements

      // const unitSphere = unit.lookup3d.boundary.sphere
      // const compSphere = component.data!.lookup3d.boundary.sphere
      // if (Sphere3D.overlaps(unitSphere, compSphere) === false) return false

      for (let i = 0; i < elements.length; i++) {
        const e = elements[i]!
        const x = conformation.x(e)
        const y = conformation.y(e)
        const z = conformation.z(e)

        // component 내에 radius 이내의 원자가 있는지 확인
        if (component.data!.lookup3d.check(x, y, z, radius)) return true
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
