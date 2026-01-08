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

    const pg = new PromiseQueue()

    merge(
      this.changed,
      this.proteinNucleicReprAlpha.pipe(distinctUntilChanged()),
      this.proteinNucleicCartoonReprAdded,
      this.interaction.enabled.pipe(distinctUntilChanged()),
    ).subscribe(() => {
      pg.clear()

      pg.enqueue(async () => {
        const exists =
          this.#plugin.managers.structure.hierarchy.current.structures.filter(
            (s) => this.#plugin.state.data.cells.has(s.cell.transform.ref),
          )
        await this.#plugin.managers.structure.component.applyTheme(
          {
            action: {
              name: 'transparency',
              params: {
                value: 1 - this.proteinNucleicReprAlpha.value,
              },
            },
            representations: ['cartoon'],
            selection: VoraStructureSelectionQueries.ProteinNucleic, // only protein
          },
          exists,
        )

        await this.interaction.clearInteractions().then(() => {
          if (this.interaction.enabled.value)
            return this.interaction.showIncludedLigandsInteractions()
        })
      }).catch(() => {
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

  exportToCifForConvert(filename: string, structures: Component[]) {
    return this.exportToCif(filename, structures, {
      skipCategoryNames: new Set([
        'struct_conf',
        'struct_conn',
        'struct_sheet_range',
        // categories duplicated when export to cif
        // causing error in convert into pdb by maxit
        //
        // Using to_cif with copyAllCategories: false may result in duplicate categories.
        //
        // https://github.com/molstar/molstar/issues/1738
        'chem_comp_bond',
      ]),
    })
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
