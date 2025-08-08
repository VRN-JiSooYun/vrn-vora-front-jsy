import { type StateObjectSelector } from 'molstar/lib/mol-state'
import { getFileExtension, getFileName } from '../utils/file'
import { getExtensionFromUrl, getNameFromUrl } from '../utils/url'
import type { VoraMolstar } from '../VoraMolstar'
import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'
import { VoraStructureEntry } from './VoraStructureEntry'
import { Subject } from 'rxjs'
import { VoraStructureMeasurementManager } from './VoraStructureMeasurementManager'

export class VoraStructureManager {
  readonly wrapper: VoraMolstar
  readonly measurement: VoraStructureMeasurementManager
  readonly entries: VoraStructureEntry[] = []
  readonly changed = new Subject()

  get #plugin() {
    return this.wrapper.plugin
  }

  constructor(wrapper: VoraMolstar) {
    this.wrapper = wrapper
    this.measurement = new VoraStructureMeasurementManager(this.wrapper)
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

  async #createEntry(url: string, label: string, format: 'mmcif' | 'pdb') {
    const data = (await this.#plugin.builders.data.download(
      { url, label },
      { state: { isGhost: true }, tags: [] },
    )) as StateObjectSelector<PluginStateObject.Data.String>

    const entry = await VoraStructureEntry.create(this.wrapper, data, format)
    this.entries.push(entry)

    this.changed.next(null)
  }
}

function convertToChemicalExtension(ext: string): 'mmcif' | 'pdb' {
  switch (ext.toLowerCase()) {
    case 'cif':
      return 'mmcif'
    case 'pdb':
      return 'pdb'
    default:
      throw null
  }
}
