<script setup lang="ts">
import { provide } from 'vue'
import type { LayoutState } from '../types/layout'

import ActivityBar from './ActivityBar/ActivityBar.vue'
import StatusBar from './StatusBar.vue'
import LeftPanel from './LeftPanel.vue'
import RightPanel from './RightPanel.vue'
import EdtiorArea from './Editor/EditorArea.vue'
import BottomPanel from './BottomPanel.vue'

const state = defineModel<LayoutState>({
  required: true,
})

defineEmits<{
  openCommandCenter: []
}>()

provide('layoutDetail', state)
</script>

<template>
  <div class="flex flex-col h-dvh w-dvw select-none">
    <ActivityBar @open-command-center="$emit('openCommandCenter')">
      <template #banner>
        <slot name="activitybar-banner" />
      </template>

      <template #toolbar>
        <slot name="activitybar-toolbar" />
      </template>
    </ActivityBar>

    <div class="flex-1 flex flex-row">
      <LeftPanel>
        <template #menu>
          <slot name="leftpanel-menu" />
        </template>

        <template #detail>
          <slot name="leftpanel-detail" />
        </template>
      </LeftPanel>

      <div class="flex-1 flex flex-col">
        <EdtiorArea class="flex-1">
          <slot name="editorarea" />
        </EdtiorArea>
        <BottomPanel>
          <slot name="bottompanel" />
        </BottomPanel>
      </div>

      <RightPanel>
        <template #detail>
          <slot name="rightpanel-detail" />
        </template>

        <template #menu>
          <slot name="rightpanel-menu" />
        </template>
      </RightPanel>
    </div>

    <StatusBar>
      <slot name="statusbar" />
    </StatusBar>
  </div>
</template>
