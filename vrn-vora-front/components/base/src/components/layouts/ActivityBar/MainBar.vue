<script setup lang="ts">
import type { LayoutState } from '../State'
import CompanyLogo from '../../../assets/CompanyLogo.vue'
import CommandCenter from './CommandCenter.vue'

const props = defineProps<{
  state: LayoutState
}>()

const { state } = props
</script>

<template>
  <div class="h-[35px] bg-[#ff6500] relative z-[700] shadow-sm/10">
    <div class="flex flex-row items-center h-full absolute left-[5px]">
      <button type="button">
        <CompanyLogo class="fill-white" />
      </button>
    </div>

    <CommandCenter />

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
