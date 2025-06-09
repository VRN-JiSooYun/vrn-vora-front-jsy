<script setup lang="ts">
import type { LayoutState } from '../State'
import CompanyLogo from '../../../assets/CompanyLogo.vue'
import CommandCenter from './CommandCenter.vue'

const props = defineProps<{
  state: LayoutState
}>()

defineEmits<{
  openCommandCenter: []
}>()

const { state } = props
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
        class="absolute mr-[12px] top-0 right-full h-full flex flex-row gap-[10px] align-middle"
      >
        <vscode-icon
          class="content-center"
          name="discard"
          action-icon
        ></vscode-icon>
        <vscode-icon
          class="content-center"
          name="redo"
          action-icon
        ></vscode-icon>
      </div>

      <div
        class="relative w-full h-[30px] border-[#705fd5] border-solid border-[1px] rounded-[5px] bg-white/5 content-center text-center hover:border-[#705fd5] hover:bg-white/15"
      >
        <span
          class="flex flex-row items-center justify-center gap-1 cursor-pointer text-[#a59dd1] hover:text-white"
          @click="$emit('openCommandCenter')"
        >
          <span class="codicon codicon-search" />
          <span> Workspace </span>
        </span>

        <CommandCenter
          v-if="state.activityBar.main.commandCenter.open"
          :commander="state.activityBar.main.commandCenter.commander"
          @close="state.activityBar.main.commandCenter.open = false"
        />
      </div>

      <!-- Copilot section, VORA + LLM?  -->
    </div>

    <div
      class="flex flex-row gap-[6px] items-center h-full absolute top-0 right-0 text-white"
    >
      <div>
        <vscode-icon
          class="p-[3px]"
          action-icon
          name="layout"
        ></vscode-icon>
        <vscode-icon
          class="p-[3px]"
          action-icon
          :name="
            state.leftPanel.open
              ? 'layout-sidebar-left'
              : 'layout-sidebar-left-off'
          "
          @click="state.leftPanel.open = !state.leftPanel.open"
        ></vscode-icon>
        <vscode-icon
          class="p-[3px]"
          action-icon
          :name="state.bottomPanel.open ? 'layout-panel' : 'layout-panel-off'"
          @click="state.bottomPanel.open = !state.bottomPanel.open"
        ></vscode-icon>
        <vscode-icon
          class="p-[3px]"
          action-icon
          :name="
            state.rightPanel.open
              ? 'layout-sidebar-right'
              : 'layout-sidebar-right-off'
          "
          @click="state.rightPanel.open = !state.rightPanel.open"
        ></vscode-icon>
      </div>

      <div>
        <vscode-icon
          class="p-[3px]"
          name="chrome-minimize"
          action-icon
        ></vscode-icon>
        <vscode-icon
          class="p-[3px]"
          name="chrome-restore"
          action-icon
        ></vscode-icon>
        <vscode-icon
          class="p-[3px]"
          name="close"
          action-icon
        ></vscode-icon>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
