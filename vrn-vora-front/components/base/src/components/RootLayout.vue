<script setup lang="ts">
import { provide } from 'vue'
import type { LayoutDetails } from '../types/LayoutDetails'

import ActivityBar from './ActivityBar.vue'
import StatusBar from './StatusBar.vue'
import LeftPanel from './LeftPanel.vue'
import RightPanel from './RightPanel.vue'
import EdtiorArea from './EditorArea.vue'
import BottomPanel from './BottomPanel.vue'

const layoutDetails = defineModel<LayoutDetails>({
  required: true,
})
provide('layoutDetail', layoutDetails)
</script>

<template>
  <div v-if="layoutDetails.banner.visible">
    <slot name="banner" />
  </div>
  <div class="flex flex-col h-dvh w-dvw select-none">
    <ActivityBar>
      <template #main>
        <slot name="activitybar-main" />
      </template>

      <template #sub1>
        <slot name="activitybar-sub1" />
      </template>

      <template #sub2>
        <slot name="activitybar-sub2" />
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
