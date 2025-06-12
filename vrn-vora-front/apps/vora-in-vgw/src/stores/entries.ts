import { defineStore } from 'pinia'
import { useSessionStore } from './session'
import { getFileExtension } from '../logics/file'
import { format } from 'date-fns'

export const useEntriesStore = defineStore('entries', () => {
  const session$ = useSessionStore()

  async function addFile(file: File) {
    const ext = getFileExtension(file)
    const data = await file.text()

    const resourceId = session$.entries.has(file.name)
      ? file.name + '_' + format(Date.now(), `HHmmss`)
      : file.name

    session$.entries.set(resourceId, {
      ext,
      data,
    })

    if (session$.editorArea.activeEditor) {
      // TODO: add view on activeEdtior
    } else {
      // TODO: add editor on editorArea
      session$.editorArea.root = {
        type: 'World',
      }
    }
  }

  return { entries: session$.entries, addFile }
})
