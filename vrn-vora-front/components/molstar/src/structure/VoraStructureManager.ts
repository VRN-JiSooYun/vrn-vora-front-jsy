import { type StateObjectSelector } from 'molstar/lib/mol-state'
import { getFileExtension, getFileName } from '../utils/file'
import { getExtensionFromUrl, getNameFromUrl } from '../utils/url'
import type { VoraMolstar } from '../VoraMolstar'
import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'
import { VoraStructureEntry } from './VoraStructureEntry'
import { Subject } from 'rxjs'
import { VoraStructureMeasurementManager } from './VoraStructureMeasurementManager'
import { EntryColors } from './Color'
import { Color } from 'molstar/lib/mol-util/color'
import type { Structure } from '../types'
import { to_mmCIF } from 'molstar/lib/mol-model/structure'

export class VoraStructureManager {
  readonly vm: VoraMolstar
  readonly measurement: VoraStructureMeasurementManager
  readonly entries: VoraStructureEntry[] = []
  readonly changed = new Subject()

  #entryCreatedCount = 0

  get #plugin() {
    return this.vm.plugin
  }

  constructor(vm: VoraMolstar) {
    this.vm = vm
    this.measurement = new VoraStructureMeasurementManager(this.vm)

    this.vm.plugin.managers.structure.selection.events.changed.subscribe(() => {
      for (const entry of this.entries) entry._refreshSelection()

      this.changed.next(null)
    })
  }

  async createEntryFromUrl(url: string) {
    const name = getNameFromUrl(url)
    const ext = getExtensionFromUrl(url)

    const chemExt = convertToChemicalExtension(ext)

    if (name.length === 0 || chemExt == null) {
      console.error('Invalid URL or unsupported extension:', url)
      return
    }

    try {
      await this.#createEntry(url, name, chemExt)
    } catch (error) {
      console.error('Error adding data from URL:', error)
    }
  }

  async createEntryFromFile(file: File) {
    const name = getFileName(file)
    const ext = getFileExtension(file)

    const chemExt = convertToChemicalExtension(ext)

    if (name.length === 0 || chemExt == null) {
      console.error('Invalid URL or unsupported extension:', `${name}.${ext}`)
      return
    }

    const url = URL.createObjectURL(file)
    try {
      await this.#createEntry(url, name, chemExt)
    } finally {
      // Clean up the object URL after use
      URL.revokeObjectURL(url)
    }
  }

  exportToCif(filename: string, structures: Structure[]) {
    const str = to_mmCIF(
      filename,
      // TODO remove any casting when molstar v5 released
      structures.map((s) => s.data!) as any,
      false,
      {
        // copyAllCategories: true,
        doNotReindexAtomSiteId: true,
        skipCategoryNames: new Set(
          // TODO
          ['struct_conf', 'struct_conn', 'struct_sheet_range'],
        ),
        copyAllCategories: false,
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
