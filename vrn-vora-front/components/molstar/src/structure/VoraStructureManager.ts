import { type StateObjectSelector } from 'molstar/lib/mol-state'
import { getFileExtension, getFileName } from '../utils/file'
import { getExtensionFromUrl, getNameFromUrl } from '../utils/url'
import type { VoraMolstar } from '../VoraMolstar'
import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'
import { VoraStructureEntry } from './VoraStructureEntry'
import { BehaviorSubject, distinctUntilChanged, merge, Subject } from 'rxjs'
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

export class VoraStructureManager {
  readonly vm: VoraMolstar
  readonly measurement: VoraStructureMeasurementManager
  readonly interaction: VoraStructureInteractionManager
  readonly entries: VoraStructureEntry[] = []

  get entriesIsPdbOrCif() {
    return this.entries.filter(
      (entry) => entry.format === 'mmcif' || entry.format === 'pdb',
    )
  }

  readonly changed = new Subject()
  readonly proteinNucleicReprAlpha = new BehaviorSubject<number>(1)
  readonly proteinNucleicCartoonReprAdded = new Subject<void>()

  #entryCreatedCount = 0
  readonly #themeQueue = new PromiseQueue()
  // Separate queue so label rebuild and protein/nucleic transparency rebuild do not cancel each other.
  readonly #labelQueue = new PromiseQueue()
  readonly #proteinNucleicHiddenResidues = new Map<
    string,
    ProteinNucleicHiddenResidueKey
  >()
  readonly #residueLabelResidues = new Map<string, ResidueReprKey>()
  readonly #atomLabelResidues = new Map<string, ResidueReprKey>()
  // One overlay component per structure for each label level.
  readonly #residueLabelOverlayComponentRefs = new Map<string, string>()
  readonly #atomLabelOverlayComponentRefs = new Map<string, string>()

  get #plugin() {
    return this.vm.plugin
  }

  constructor(vm: VoraMolstar) {
    this.vm = vm
    this.measurement = new VoraStructureMeasurementManager(this.vm)
    this.interaction = new VoraStructureInteractionManager(this.vm)

    this.vm.plugin.managers.structure.selection.events.changed.subscribe(() => {
      for (const entry of this.entries) {
        // this event is also fired when structure is added or removed
        // so we need to check if the entry's structure is still present
        if (entry.data.isOk) entry._refreshSelection()
      }

      this.changed.next(null)
    })

    merge(
      this.changed,
      this.proteinNucleicReprAlpha.pipe(distinctUntilChanged()),
      this.proteinNucleicCartoonReprAdded,
      this.interaction.enabled.pipe(distinctUntilChanged()),
    ).subscribe(() => {
      void this.reapplyProteinNucleicTransparency()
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

        // 2) rebuild from the full hidden residue set and apply full transparency.
        if (this.#proteinNucleicHiddenResidues.size > 0) {
          const structureByRef = new Map(
            exists.map((s) => [s.cell.transform.ref, s] as const),
          )

          const grouped = new Map<string, ProteinNucleicHiddenResidueKey[]>()
          for (const residue of this.#proteinNucleicHiddenResidues.values()) {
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

        await this.interaction.clearInteractions().then(() => {
          if (this.interaction.enabled.value)
            return this.interaction.showIncludedLigandsInteractions()
        })
      })
      .catch(() => {
        // rejected by queue cleared
      })
  }

  addResidueLabels(residues: Iterable<ResidueReprKey>) {
    let changed = false
    for (const residue of residues) {
      const key = residueReprKey(residue)
      if (this.#residueLabelResidues.has(key)) continue
      this.#residueLabelResidues.set(key, residue)
      changed = true
    }
    return changed
  }

  addAtomLabels(residues: Iterable<ResidueReprKey>) {
    let changed = false
    for (const residue of residues) {
      const key = residueReprKey(residue)
      if (this.#atomLabelResidues.has(key)) continue
      this.#atomLabelResidues.set(key, residue)
      changed = true
    }
    return changed
  }

  removeLabels(residues: Iterable<ResidueReprKey>) {
    let changed = false
    for (const residue of residues) {
      const key = residueReprKey(residue)
      if (this.#residueLabelResidues.delete(key)) changed = true
      if (this.#atomLabelResidues.delete(key)) changed = true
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

  async reapplyLabels() {
    // Rebuild policy: always clear + rebuild from the current full sets.
    this.#labelQueue.clear()
    await this.#labelQueue
      .enqueue(async () => {
        const structures =
          this.#plugin.managers.structure.hierarchy.current.structures.filter(
            (s) => this.#plugin.state.data.cells.has(s.cell.transform.ref),
          )
        const structureByRef = new Map(
          structures.map((s) => [s.cell.transform.ref, s] as const),
        )
        const existingRefs = new Set(structureByRef.keys())

        // Keep state map clean when a structure was removed/reloaded.
        for (const [key, residue] of this.#residueLabelResidues.entries()) {
          if (existingRefs.has(residue.structureRef)) continue
          this.#residueLabelResidues.delete(key)
        }
        for (const [key, residue] of this.#atomLabelResidues.entries()) {
          if (existingRefs.has(residue.structureRef)) continue
          this.#atomLabelResidues.delete(key)
        }

        // start of transaction
        const update = this.#plugin.build()

        // Drop old overlays first; representation children are removed together.
        for (const ref of this.#residueLabelOverlayComponentRefs.values()) {
          update.delete(ref)
        }
        for (const ref of this.#atomLabelOverlayComponentRefs.values()) {
          update.delete(ref)
        }
        this.#residueLabelOverlayComponentRefs.clear()
        this.#atomLabelOverlayComponentRefs.clear()

        const residueBuckets = groupResidueReprKeysByStructure(
          this.#residueLabelResidues.values(),
        )
        const atomBuckets = groupResidueReprKeysByStructure(
          this.#atomLabelResidues.values(),
        )

        // Build one residue-label overlay per structure.
        for (const [structureRef, residues] of residueBuckets.entries()) {
          const targetStructure =
            structureByRef.get(structureRef)?.cell.obj?.data
          if (!targetStructure) continue
          const expression = createResidueReprExpression(residues)
          if (!expression) continue

          const component = update
            .to(structureRef)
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

          this.#residueLabelOverlayComponentRefs.set(
            structureRef,
            component.ref,
          )
        }

        // Build one atom-label overlay per structure.
        for (const [structureRef, residues] of atomBuckets.entries()) {
          const targetStructure =
            structureByRef.get(structureRef)?.cell.obj?.data
          if (!targetStructure) continue
          const expression = createResidueReprExpression(residues)
          if (!expression) continue

          const component = update
            .to(structureRef)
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

          this.#atomLabelOverlayComponentRefs.set(structureRef, component.ref)
        }

        // commit transaction
        await update.commit()
      })
      .catch(() => {
        // rejected by queue cleared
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

    const data = (await this.#plugin.builders.data.download(
      { url, label },
      { state: { isGhost: true }, tags: [] },
    )) as StateObjectSelector<PluginStateObject.Data.String>

    const color = EntryColors.at(this.#entryCreatedCount % EntryColors.length)!
    this.#entryCreatedCount += 1
    const entry = await VoraStructureEntry.create(
      this.vm,
      data,
      format,
      Color.fromHexStyle(color),
    )
    this.entries.push(entry)

    this.changed.next(null)

    return entry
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

function residueToKey(residue: ProteinNucleicHiddenResidueKey) {
  return `${residue.structureRef}:${residue.chainId}:${residue.authSeqId}`
}

function residueReprKey(residue: ResidueReprKey) {
  return `${residue.structureRef}:${residue.chainId}:${residue.authSeqId}`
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

function createResidueReprExpression(residues: ResidueReprKey[]) {
  if (residues.length === 0) return undefined

  // Build a union expression of residue predicates.
  const residueExpressions = residues.map((r) =>
    MS.struct.generator.atomGroups({
      'chain-test': MS.core.rel.eq([
        MS.struct.atomProperty.macromolecular.auth_asym_id(),
        r.chainId,
      ]),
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

function createHiddenResiduesSelection(
  residues: ProteinNucleicHiddenResidueKey[],
) {
  const residueSelections = residues.map((r) =>
    MS.struct.generator.atomGroups({
      'chain-test': MS.core.rel.eq([
        MS.struct.atomProperty.macromolecular.auth_asym_id(),
        r.chainId,
      ]),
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
