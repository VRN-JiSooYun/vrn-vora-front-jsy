import { ref } from 'vue'
import { defineStore } from 'pinia'
import { DefaultLayoutState } from '@vrn-vora-front/components-base'

const startValue = (() => {
  const cloned = structuredClone(DefaultLayoutState)
  cloned.activityBar.banner.visible = false
  return cloned
})()

export const useLayoutStateStore = defineStore('layoutState', () => {
  const layoutState = ref(structuredClone(startValue))

  return { layoutState }
})
