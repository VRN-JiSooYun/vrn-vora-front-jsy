<script setup lang="ts">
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
}>()

const { state } = props

const { isFullscreen, enter, exit } = useFullscreen()
const noWindowOpener = window.opener == null

function closeWindow() {
  window.close()
}
function openNewVORA() {
  const currentUrl = new URL(window.location.href)
  const url = currentUrl.origin + currentUrl.pathname + '?startFrom=empty'
  window.open(url.toString(), '_blank', 'popup=true')
}
</script>

<template>
  <div class="h-[35px] bg-[#433a79] relative z-[700] shadow-sm/10">
    <div class="flex flex-row items-center h-full absolute left-[5px] gap-1">
      <button
        type="button"
        class="cursor-pointer"
      >
        <CompanyLogo class="fill-white" />
      </button>

      <span class="hubot-sans">
        <span class="text-white font-bold">VORA</span>
        <!-- <span class="text-white/50 text-[10px]"> by AD 2nd</span> -->
      </span>
    </div>

    <div
      class="max-w-[500px] h-full relative content-center"
      style="margin: 0 auto"
    >
      <div
        class="absolute mr-[12px] top-0 right-full h-full flex flex-row gap-[10px] align-middle items-center"
      >
        <IconButton
          preset="default"
          category="codicons"
          name="discard"
          disabled
        />
        <IconButton
          preset="default"
          category="codicons"
          name="redo"
          disabled
        />
      </div>

      <div
        class="relative w-full h-[30px] border-[#705fd5] border-solid border-[1px] rounded-[5px] bg-white/5 content-center text-center hover:border-[#705fd5] hover:bg-white/15"
      >
        <span
          class="flex flex-row items-center justify-center gap-1 cursor-pointer text-[#a59dd1] hover:text-white"
          @click="$emit('openCommandCenter')"
        >
          <IconifyIcon
            collection="codicons"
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

      <!-- Copilot section, VORA + LLM?  -->
    </div>

    <div
      class="flex flex-row gap-[10px] items-center h-full absolute top-0 right-0"
    >
      <div class="flex flex-row items-center gap-[3px]">
        <IconButton
          preset="default"
          category="codicons"
          name="layout"
        />
        <IconButton
          preset="default"
          category="codicons"
          :name="
            state.leftPanel.open
              ? 'layout-sidebar-left'
              : 'layout-sidebar-left-off'
          "
          @click="state.leftPanel.open = !state.leftPanel.open"
        />
        <IconButton
          preset="default"
          category="codicons"
          :name="state.bottomPanel.open ? 'layout-panel' : 'layout-panel-off'"
          @click="state.bottomPanel.open = !state.bottomPanel.open"
        />
        <IconButton
          preset="default"
          category="codicons"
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
          category="codicons"
          name="add"
          @click="openNewVORA"
        />
        <IconButton
          preset="default"
          category="codicons"
          :name="isFullscreen ? 'chrome-restore' : 'chrome-maximize'"
          @click="isFullscreen ? exit() : enter()"
        />
        <IconButton
          preset="default"
          category="codicons"
          :name="noWindowOpener ? 'blank' : 'close'"
          :disabled="noWindowOpener ? true : undefined"
          @click="closeWindow"
        />
      </div>
    </div>
  </div>
</template>
