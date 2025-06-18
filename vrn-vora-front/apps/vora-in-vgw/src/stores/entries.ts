import { defineStore } from 'pinia'
import { useSessionStore } from './session'
import { getFileExtension } from '../logics/file'
import { format } from 'date-fns'
import { PluginContext } from 'molstar/lib/mol-plugin/context'

export const useEntriesStore = defineStore('entries', () => {
  const session$ = useSessionStore()
  const entries = session$.entries

  async function addFile(file: File) {
    const resourceId = entries.has(file.name)
      ? file.name + '_' + format(Date.now(), `HHmmss`)
      : file.name

    const ext = getFileExtension(file)
    // const data = await file.text()

    entries.set(resourceId, {
      name: file.name,
      ext,
      data: file,
    })

    if (session$.editorArea.activeEditor == null) {
      session$.editorArea.activeEditor = {
        type: 'World',
      }
      session$.editorArea.root = session$.editorArea.activeEditor

      // @ts-expect-error why
      window.addEventListener(
        'molstarready',
        async (e: CustomEvent) => {
          const plugin = e.detail.plugin as PluginContext

          console.log(plugin)

          const url = URL.createObjectURL(file)

          const data = await plugin.builders.data.download(
            { url },
            { state: { isGhost: true } },
          )
          const trajectory = await plugin.builders.structure.parseTrajectory(
            data,
            'pdb',
          )

          const result = await plugin.builders.structure.hierarchy.applyPreset(
            trajectory,
            'default',
          )
        },
        { once: true },
      )
    } else {
      ;(async () => {
        // @ts-expect-error why
        const plugin = window.plugin as PluginContext

        console.log(plugin)

        const url = URL.createObjectURL(file)

        const data = await plugin.builders.data.download(
          { url },
          { state: { isGhost: true } },
        )
        const trajectory = await plugin.builders.structure.parseTrajectory(
          data,
          'pdb',
        )

        const result = await plugin.builders.structure.hierarchy.applyPreset(
          trajectory,
          'default',
        )
      })()
    }
  }

  return { entries, addFile }
})
