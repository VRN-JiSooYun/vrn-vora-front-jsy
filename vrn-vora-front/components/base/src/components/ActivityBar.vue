<script setup lang="ts">
import { inject, type Ref } from 'vue'
import type { LayoutDetails } from '../types/LayoutDetails'
import CompanyLogo from '../assets/CompanyLogo.vue'

const layoutDetails = inject<Ref<LayoutDetails>>('layoutDetail')!
</script>

<template>
  <header class="flex flex-col w-full">
    <div class="h-[35px] bg-[#ff6500] relative z-[700] shadow-sm/10">
      <div class="flex flex-row items-center h-full absolute left-[5px]">
        <button type="button">
          <CompanyLogo class="fill-white" />
        </button>
      </div>
      <slot name="main"></slot>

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
              layoutDetails.leftPanel.open
                ? 'layout-sidebar-left'
                : 'layout-sidebar-left-off'
            "
            @click="
              layoutDetails.leftPanel.open = !layoutDetails.leftPanel.open
            "
          ></vscode-icon>
          <vscode-icon
            class="p-[3px]"
            action-icon
            :name="
              layoutDetails.bottomPanel.open
                ? 'layout-panel'
                : 'layout-panel-off'
            "
            @click="
              layoutDetails.bottomPanel.open = !layoutDetails.bottomPanel.open
            "
          ></vscode-icon>
          <vscode-icon
            class="p-[3px]"
            action-icon
            :name="
              layoutDetails.rightPanel.open
                ? 'layout-sidebar-right'
                : 'layout-sidebar-right-off'
            "
            @click="
              layoutDetails.rightPanel.open = !layoutDetails.rightPanel.open
            "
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

    <div
      v-show="layoutDetails.activityBar.sub1.visible"
      class="h-[35px] bg-[#f4934e] z-[600] shadow-sm/10"
    >
      <slot name="sub1"></slot>
    </div>
    <div
      v-show="layoutDetails.activityBar.sub2.visible"
      class="h-[35px] bg-indigo-500 z-[500] shadow-sm/10"
    >
      <slot name="sub2"></slot>
    </div>
  </header>
</template>
