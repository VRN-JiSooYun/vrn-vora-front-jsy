import { computed } from 'vue'
import { defineStore } from 'pinia'

import { useSessionStore } from './session'

export const useEditorAreaStore = defineStore('editorArea', () => {
  const session$ = useSessionStore()

  // TODO

  //#region TEMPORARY WE HAVE ONLY ONE EDITOR BOX
  const noEditor = computed(() => {
    return session$.editorArea.root == null
  })
  //#endregion

  return { editorArea: session$.editorArea, noEditor }
})
