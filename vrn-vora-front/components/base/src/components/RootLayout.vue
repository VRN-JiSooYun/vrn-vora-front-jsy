<script setup lang="ts">
import { onMounted, provide, ref, useTemplateRef } from 'vue'
import { useResizeObserver } from '@vueuse/core'

import type { Layout } from '../types/layout'

import ActivityBar from './ActivityBar/ActivityBar.vue'
import StatusBar from './StatusBar.vue'
import LeftPanel from './Panel/LeftPanel.vue'
import TopPanel from './Panel/TopPanel.vue'
import BottomPanel from './Panel/BottomPanel.vue'
import RightPanel from './Panel/RightPanel.vue'

const state = defineModel<Layout>({
  required: true,
})

defineEmits<{
  openCommandCenter: []
  contextmenuLogo: [event: PointerEvent]
}>()

provide('layoutDetail', state)

const activityBarRef = useTemplateRef('activityBar')
// const statusBarRef = useTemplateRef('statusBar')
// NOTE: use hardcoded 22px for status bar height
const middleRowMaxHeight = ref<string>()
onMounted(() => {
  const activityBarRootEl = activityBarRef.value!.$el as HTMLElement
  // const statusBarRootEl = statusBarRef.value!.$el as HTMLElement

  useResizeObserver(
    [
      activityBarRootEl,
      // statusBarRootEl
    ],
    () => {
      middleRowMaxHeight.value = `calc(100% - ${activityBarRootEl.offsetHeight}px - ${22}px)`
    },
  )
})

const topPanelRef = useTemplateRef('topPanel')
const bottomPanelRef = useTemplateRef('bottomPanel')
const editorAreaHeight = ref<string>()
onMounted(() => {
  const topPanelRootEl = topPanelRef.value!.$el as HTMLElement
  const bottomPanelRootEl = bottomPanelRef.value!.$el as HTMLElement
  useResizeObserver([topPanelRootEl, bottomPanelRootEl], () => {
    editorAreaHeight.value = `calc(100% - ${topPanelRootEl.offsetHeight}px - ${bottomPanelRootEl.offsetHeight}px)`
  })
})
</script>

<template>
  <div class="flex flex-col h-dvh w-dvw select-none">
    <ActivityBar
      ref="activityBar"
      @open-command-center="$emit('openCommandCenter')"
      @contextmenu-logo="$emit('contextmenuLogo', $event)"
    >
      <template #banner>
        <slot name="activitybar-banner" />
      </template>

      <template #toolbar>
        <slot name="activitybar-toolbar" />
      </template>

      <template #favorite>
        <slot name="activitybar-favorite" />
      </template>
    </ActivityBar>

    <div
      class="flex-1 flex flex-row"
      :style="{
        maxHeight: middleRowMaxHeight,
      }"
    >
      <LeftPanel class="shrink-0">
        <!-- <template #menu-top>
          <slot name="leftpanel-menu-top" />
        </template>
        <template #menu-bottom>
          <slot name="leftpanel-menu-bottom" />
        </template> -->

        <template #detail>
          <slot name="leftpanel-detail" />
        </template>
      </LeftPanel>

      <!-- overflow-x-hidden for left right panel resize -->
      <!-- overflow-y-hidden for bottomPanel size:0 & open: true -->
      <div class="flex-1 flex flex-col overflow-hidden">
        <TopPanel
          ref="topPanel"
          class="shrink-0"
        >
          <slot name="toppanel" />
        </TopPanel>
        <main
          class="overflow-hidden z-100 relative"
          :style="{ height: editorAreaHeight }"
        >
          <slot name="editorarea" />
        </main>
        <BottomPanel
          ref="bottomPanel"
          class="shrink-0"
        >
          <template #menu>
            <slot name="bottompanel-menu" />
          </template>

          <template #detail-buttons>
            <slot name="bottompanel-detail-buttons" />
          </template>

          <template #detail>
            <slot name="bottompanel-detail" />
          </template>
        </BottomPanel>
      </div>

      <RightPanel class="shrink-0">
        <template #detail>
          <slot name="rightpanel-detail" />
        </template>

        <template #menu-top>
          <slot name="rightpanel-menu-top" />
        </template>
        <template #menu-bottom>
          <slot name="rightpanel-menu-bottom" />
        </template>
      </RightPanel>
    </div>

    <StatusBar ref="statusBar">
      <template #left>
        <slot name="statusbar-left" />
      </template>
      <template #right>
        <slot name="statusbar-right" />
      </template>
    </StatusBar>
  </div>
</template>
