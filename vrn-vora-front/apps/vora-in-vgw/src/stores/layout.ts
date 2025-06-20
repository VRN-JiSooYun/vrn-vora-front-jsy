import { watchEffect } from 'vue'
import { defineStore } from 'pinia'

import type { ICommander } from '@vrn-vora-front/components-base'

import { useSessionStore } from './session'

export const useLayoutStore = defineStore('layout', () => {
  const session$ = useSessionStore()
  const layout = session$.layout

  function setCommander(commander: ICommander | undefined) {
    session$.layout.activityBar.main.commandCenter.commander = commander
  }

  watchEffect(() => {
    if (layout.leftPanel.open && !layout.leftPanel.active)
      layout.leftPanel.active = 'navigator'

    if (layout.rightPanel.open && !layout.rightPanel.active)
      layout.rightPanel.active = 'docking'
  })

  return { layout: session$.layout, setCommander }
})
