import { ref } from 'vue'
import { defineStore } from 'pinia'
import {
  DefaultLayoutState,
  type ICommander,
} from '@vrn-vora-front/components-base'

const startValue = (() => {
  const cloned = structuredClone(DefaultLayoutState)
  cloned.activityBar.banner.visible = false
  return cloned
})()

export const useLayoutStateStore = defineStore('layoutState', () => {
  const layoutState = ref(structuredClone(startValue))

  function setCommander(commander: ICommander | false) {
    if (commander) {
      layoutState.value.activityBar.main.commandCenter.commander = commander
      layoutState.value.activityBar.main.commandCenter.open = true
    } else {
      layoutState.value.activityBar.main.commandCenter.commander = undefined
      layoutState.value.activityBar.main.commandCenter.open = false
    }
  }

  return { layoutState, setCommander }
})
