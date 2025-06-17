import { defineStore } from 'pinia'
import { useSessionStore } from './session'
import { getFileExtension } from '../logics/file'
import { format } from 'date-fns'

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
    } else {
      alert(
        'An editor is already active. Please close it before adding a new file.',
      )
    }
  }

  return { entries, addFile }
})
