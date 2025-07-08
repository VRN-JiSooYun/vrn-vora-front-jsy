import { shallowRef } from 'vue'
import { defineStore } from 'pinia'
import type { PluginContext } from 'molstar/lib/mol-plugin/context'
import { getFileBasename } from '../logics/file'

export const usePlugin = defineStore('plugin', () => {
  const pluginRef = shallowRef<PluginContext>()

  function setPlugin(p: PluginContext) {
    pluginRef.value = p
  }

  async function addFile(file: File) {
    const plugin = pluginRef.value
    if (plugin == null) {
      console.error('Plugin is not initialized.')
      return
    }

    const url = URL.createObjectURL(file)

    const data = await plugin.builders.data.download(
      { url, label: getFileBasename(file) },
      {
        state: { isGhost: true },
      },
    )

    const trajectory = await plugin.builders.structure.parseTrajectory(
      data,
      'pdb',
    )

    const model = await plugin.builders.structure.createModel(trajectory, {
      modelIndex: 0,
    })
    const structure = await plugin.builders.structure.createStructure(model)
    const repr =
      await plugin.builders.structure.representation.addRepresentation(
        structure,
        { type: 'cartoon' },
      )

    console.log('Trajectory:', trajectory)
    console.log('Model:', model)
    console.log('Structure:', structure)
    console.log('Representation:', repr)
  }

  return { plugin: pluginRef, setPlugin, addFile }
})
