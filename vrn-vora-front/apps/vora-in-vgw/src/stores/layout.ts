import { reactive, watchEffect } from 'vue'
import { defineStore } from 'pinia'

import { DefaultLayout, type ICommander } from '@vrn-vora-front/components-base'

export const useLayoutStore = defineStore('layout', () => {
  const layout = reactive(initLayout())

  function setCommander(commander: ICommander | undefined) {
    layout.activityBar.main.commandCenter.commander = commander
  }

  watchEffect(() => {
    if (layout.leftPanel.open && !layout.leftPanel.active)
      layout.leftPanel.active = 'statetree'

    if (layout.rightPanel.open && !layout.rightPanel.active)
      layout.rightPanel.active = 'docking'
  })

  return { layout, setCommander }
})

function initLayout() {
  const cloned = structuredClone(DefaultLayout)

  cloned.activityBar.banner.visible = true

  return cloned
}
