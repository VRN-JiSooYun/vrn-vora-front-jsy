import { defineStore } from 'pinia'

import type { ICommander } from '@vrn-vora-front/components-base'

import { useSessionStore } from './session'

export const useLayoutStore = defineStore('layout', () => {
  const session$ = useSessionStore()

  function setCommander(commander: ICommander | undefined) {
    session$.layout.activityBar.main.commandCenter.commander = commander
  }

  return { layout: session$.layout, setCommander }
})
