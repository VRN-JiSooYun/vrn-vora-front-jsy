import type { StateObjectSelector } from 'molstar/lib/mol-state'
import type { VTrajHierPresetProvider1 } from '../presets/TrajectoryHierarchyPresetProvider'
import { getFileExtension, getFileName } from '../utils/file'
import { getExtensionFromUrl, getNameFromUrl } from '../utils/url'
import type { VoraMolstarController } from '../VoraMolstarController'
import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'

export class StructureManager {
  readonly wrapper: VoraMolstarController

  constructor(wrapper: VoraMolstarController) {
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

    const trajectory = await plugin.builders.structure.parseTrajectory(
      data,
      format,
    )

    const {
      model,
      structure,
      chains,
      protein,
      nucleic,
      ligand,
      lipid,
      ion,
      water,
    } = await (plugin.builders.structure.hierarchy.applyPreset(
      trajectory,
      'voronoi-preset-trajectory-1' as any,
      {
        representationPreset:
          'voronoi-preset-structure-representation-1' as any,
      },
    ) as ReturnType<(typeof VTrajHierPresetProvider1)['apply']>)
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
