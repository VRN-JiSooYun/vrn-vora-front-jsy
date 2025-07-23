import { type StateObjectSelector } from 'molstar/lib/mol-state'
import { getFileExtension, getFileName } from '../utils/file'
import { getExtensionFromUrl, getNameFromUrl } from '../utils/url'
import type { VoraMolstar } from '../VoraMolstar'
import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'
import { VoraStructureEntry } from './StructureEntry'

export class StructureManager {
  readonly wrapper: VoraMolstar

  readonly entries = new Map<string, VoraStructureEntry>()

  constructor(wrapper: VoraMolstar) {
    this.wrapper = wrapper
  }

  async addDataFromUrl(url: string) {
    const name = getNameFromUrl(url)
    const ext = getExtensionFromUrl(url)

    const chemExt = convertToChemicalExtension(ext)

    if (name.length === 0 || chemExt == null) {
      console.error('Invalid URL or unsupported extension:', url)
      return
    }

    try {
      await this.#loadData(url, name, chemExt)
    } catch (error) {
      console.error('Error adding data from URL:', error)
    }
  }

  async addDataFromFile(file: File) {
    const name = getFileName(file)
    const ext = getFileExtension(file)

    const chemExt = convertToChemicalExtension(ext)

    if (name.length === 0 || chemExt == null) {
      console.error('Invalid URL or unsupported extension:', `${name}.${ext}`)
      return
    }

    const url = URL.createObjectURL(file)
    try {
      await this.#loadData(url, name, chemExt)
    } finally {
      // Clean up the object URL after use
      URL.revokeObjectURL(url)
    }
  }

  async #loadData(url: string, label: string, format: 'mmcif' | 'pdb') {
    const plugin = this.wrapper.plugin

    const data = (await plugin.builders.data.download(
      { url, label },
      { state: { isGhost: true }, tags: [] },
    )) as StateObjectSelector<PluginStateObject.Data.String>

    console.log('Data loaded:', data)

    const dataId = data.obj!.id
    const entry = await VoraStructureEntry.create(this.wrapper, data, format)

    this.entries.set(dataId, entry)

    console.log(this.entries)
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
