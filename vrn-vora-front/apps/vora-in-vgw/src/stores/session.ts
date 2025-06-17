import { ref, shallowReactive } from 'vue'
import { defineStore } from 'pinia'
import {
  DefaultLayout,
  type EditorArea,
  type Layout,
} from '@vrn-vora-front/components-base'

type Session = {
  meta: Meta
  layout: Layout
  resources: Resources
  editorArea: EditorArea
}

type Meta = {
  createdAt: Date
  updatedAt: Date
  title?: string
}

type Resource = {
  name: string
  ext: string
  data: File
}
type Resources = Map<string, Resource>

export const useSessionStore = defineStore('session', () => {
  const init = loadInitialSession()

  // level1 stores
  const meta = ref(init.meta)
  const layout = ref(init.layout)
  const resources = shallowReactive<Map<string, Resource>>(init.resources)
  const editorArea = ref<EditorArea>(init.editorArea)

  return { meta, layout, entries: resources, editorArea }
})

function loadInitialSession(): Session {
  //#region  Start with a Empty
  const now = new Date()

  const meta: Session['meta'] = (() => {
    return {
      createdAt: now,
      updatedAt: now,
    }
  })()

  const layout = (() => {
    const cloned = structuredClone(DefaultLayout)
    cloned.activityBar.banner.visible = true
    return cloned
  })()

  const resources: Session['resources'] = new Map()
  //#endregion

  const editorArea: Session['editorArea'] = {
    root: null,
    activeEditor: null,
  }

  return {
    meta,
    layout,
    resources,
    editorArea,
  }
}
