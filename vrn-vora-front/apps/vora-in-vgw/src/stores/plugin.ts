import { shallowRef } from 'vue'
import { defineStore } from 'pinia'
import type { PluginContext } from 'molstar/lib/mol-plugin/context'
import { getFileBasename, getFileExtension } from '../logics/file'
import { getTree, logNode } from '@vrn-vora-front/components-molstar'
import { useLocalStorage } from '@vueuse/core'
// import { compileIdListSelection } from 'molstar/lib/mol-script/util/id-list'
// import { MolScriptBuilder } from 'molstar/lib/mol-script/language/builder'
// import { Structure, StructureElement } from 'molstar/lib/mol-model/structure'
type Recent =
  | [type: 'minkyspick', category: string, detail: string]
  | [type: 'rcsb', code: string]

export const usePlugin = defineStore('plugin', () => {
  const pluginRef = shallowRef<PluginContext>()
  const recents = useLocalStorage<Recent[]>('VGW_VORA_RECENTS', [])
  // const recents = shallowRef<Recent[]>(getRecents())

  function setPlugin(p: PluginContext) {
    pluginRef.value = p
  }

  function addRecent(recent: Recent) {
    const existingIndex = recents.value.findIndex(
      (r) => JSON.stringify(r) === JSON.stringify(recent),
    )
    // 있으면 지운다
    if (existingIndex !== -1) recents.value.splice(existingIndex, 1)

    // 맨 앞에 추가한다
    recents.value.unshift(recent)

    // 최근 5개만 유지한다
    if (recents.value.length > 5) recents.value.pop()
  }

  async function addFile(file: File, recent?: Recent) {
    const plugin = pluginRef.value
    if (plugin == null) {
      console.error('Plugin is not initialized.')
      return
    }

    const url = URL.createObjectURL(file)
    const label = getFileBasename(file)
    const ext = getFileExtension(file)
    const chemicalExtension = ext.includes('cif')
      ? 'mmcif'
      : ext === 'pdb'
        ? 'pdb'
        : (ext as any) // TODO: check unsupported extensions

    try {
      const data = await plugin.builders.data.download(
        { url, label },
        {
          state: {
            isGhost: true,
          },
        },
      )
      const trajectory = await plugin.builders.structure.parseTrajectory(
        data,
        chemicalExtension,
      )

      await plugin.builders.structure.hierarchy.applyPreset(
        trajectory,
        'default',
        {
          representationPreset:
            'voronoi-preset-structure-representation-1' as any,
        },
      )

      if (recent) addRecent(recent)
    } catch (error) {
      console.error('Error in addFile:', error)
    } finally {
      URL.revokeObjectURL(url) // Clean up the object URL after use
    }
  }

  return { plugin: pluginRef, setPlugin, addFile, recents }
})
