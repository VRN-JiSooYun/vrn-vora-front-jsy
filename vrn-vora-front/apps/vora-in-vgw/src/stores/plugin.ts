import { shallowRef } from 'vue'
import { defineStore } from 'pinia'
import type { PluginContext } from 'molstar/lib/mol-plugin/context'
import { getFileBasename } from '../logics/file'
import { getTree, logNode } from '@vrn-vora-front/components-molstar'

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

    console.log('Data:', data)
    console.log('Trajectory:', trajectory)

    let simpleVisualize = true
    if (simpleVisualize) {
      await plugin.builders.structure.hierarchy
        .applyPreset(trajectory, 'default', {
          representationPreset: 'polymer-and-ligand',
        })
        ?.then((result) =>
          // plugin.builders.structure.tryCreateComponentStatic(
          //   result.structure,
          //   'protein',
          // ),{}
          {},
        )
        .then((comp) => {
          // plugin.managers.structure.component.addRepresentation()
        })
    } else {
      const model = await plugin.builders.structure.createModel(trajectory, {
        modelIndex: 0,
      })
      // const structure = await plugin.builders.structure.createStructure(model) // protein만 생성
      const structure = await plugin.builders.structure.createStructure(model, {
        name: 'model',
        params: [true, false],
      })
      const repr =
        await plugin.builders.structure.representation.addRepresentation(
          structure,
          { type: 'cartoon' },
        )
      await plugin.builders.structure.representation.addRepresentation(
        structure,
        { type: 'ball-and-stick' },
      )
      console.log('Model:', model)
      console.log('Structure:', structure)
      console.log('Representation:', repr)
    }

    setTimeout(() => {
      const tree = getTree(plugin)
      logNode(tree)
      // console.log('My Lemon Tree:', tree)
    }, 1000)
  }

  return { plugin: pluginRef, setPlugin, addFile }
})
