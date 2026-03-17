<script setup lang="ts">
import { computed } from 'vue'
import { useFullscreen } from '@vueuse/core'

import type { Layout } from '../../types/layout'
import CompanyLogo from '../../assets/CompanyLogo.vue'
import CommandCenter from './CommandCenter.vue'
import IconButton from '../Button/IconButton.vue'
import IconifyIcon from '../IconifyIcon.vue'

const props = defineProps<{
  state: Layout
}>()

defineEmits<{
  openCommandCenter: []
  contextmenuLogo: [event: PointerEvent]
}>()

const { state } = props

const { isFullscreen, enter, exit } = useFullscreen()
const noWindowOpener = window.opener == null

function closeWindow() {
  window.close()
}
function openNewVora() {
  const currentUrl = new URL(window.location.href)
  const url = currentUrl.origin + currentUrl.pathname + '?startFrom=empty'
  window.open(url.toString(), '_blank', 'popup=true')
}

const envBadge = computed<string | null>(() => {
  const appEnv = import.meta.env.VITE_APP_ENV
  if (!appEnv) return null
  switch (appEnv) {
    case 'dev': return 'DEV'
    case 'dev-thmoon': return 'DEV-TAEHOON'
    case 'stg': return 'STG'
    case 'local':
    default: return 'LOCAL'
  }
})
</script>

<template>
  <div class="h-[35px] bg-[#433a79] relative z-700 shadow-sm/10">
    <div
      class="logo flex flex-row items-center h-full absolute left-[5px] gap-1"
      @contextmenu="$emit('contextmenuLogo', $event)"
    >
      <CompanyLogo class="fill-white" />
      <span class="hubot-sans text-white font-bold uppercase">vora</span>
      <span
        v-if="envBadge"
        class="hubot-sans text-[10px] font-bold uppercase bg-white/20 text-white/90 px-1 py-px rounded"
      >{{ envBadge }}</span>
    </div>

    <div
      class="max-w-[500px] h-full relative content-center"
      style="margin: 0 auto"
    >
      <div
        class="absolute mr-3 top-0 right-full h-full flex flex-row gap-2.5 align-middle items-center"
      >
        <IconButton
          preset="default"
          category="codicon"
          name="discard"
          disabled
        />
        <IconButton
          preset="default"
          category="codicon"
          name="redo"
          disabled
        />
      </div>

      <div
        class="relative w-full h-[30px] border-[#705fd5] border-solid border rounded-[5px] bg-white/5 content-center text-center hover:border-[#705fd5] hover:bg-white/15"
      >
        <span
          class="flex flex-row items-center justify-center gap-1 cursor-pointer text-[#a59dd1] hover:text-white"
          @click="$emit('openCommandCenter')"
        >
          <IconifyIcon
            collection="codicon"
            name="search"
          />
          <span> Workspace </span>
        </span>

        <CommandCenter
          v-if="state.activityBar.main.commandCenter.commander"
          :commander="state.activityBar.main.commandCenter.commander"
          @close="state.activityBar.main.commandCenter.commander = undefined"
        />
      </div>
    </div>

    <div
      class="flex flex-row gap-[10px] items-center h-full absolute top-0 right-0"
    >
      <div class="flex flex-row items-center gap-[3px]">
        <IconButton
          preset="default"
          category="codicon"
          name="layout"
          class="text-[18px]"
        />
        <IconButton
          preset="default"
          category="codicon"
          :name="
            state.leftPanel.open
              ? 'layout-sidebar-left'
              : 'layout-sidebar-left-off'
          "
          class="text-[18px]"
          @click="state.leftPanel.open = !state.leftPanel.open"
        />
        <IconButton
          preset="default"
          category="codicon"
          :name="state.bottomPanel.open ? 'layout-panel' : 'layout-panel-off'"
          class="text-[18px]"
          @click="state.bottomPanel.open = !state.bottomPanel.open"
        />
        <IconButton
          preset="default"
          category="codicon"
          :name="state.topPanel.open ? 'layout-panel' : 'layout-panel-off'"
          class="text-[18px] *:rotate-180"
          @click="state.topPanel.open = !state.topPanel.open"
        />
        <IconButton
          preset="default"
          category="codicon"
          :name="
            state.rightPanel.open
              ? 'layout-sidebar-right'
              : 'layout-sidebar-right-off'
          "
          @click="state.rightPanel.open = !state.rightPanel.open"
        />
      </div>

      <div class="flex flex-row items-center gap-[3px] mr-[3px]">
        <IconButton
          preset="default"
          category="codicon"
          name="add"
          class="text-[18px]"
          @click="openNewVora"
        />
        <IconButton
          preset="default"
          category="codicon"
          :name="isFullscreen ? 'chrome-restore' : 'chrome-maximize'"
          class="text-[18px]"
          @click="isFullscreen ? exit() : enter()"
        />
        <IconButton
          preset="default"
          category="codicon"
          :name="noWindowOpener ? 'blank' : 'close'"
          :disabled="noWindowOpener ? true : undefined"
          class="text-[18px]"
          @click="closeWindow"
        />
      </div>
    </div>
  </div>
</template>
