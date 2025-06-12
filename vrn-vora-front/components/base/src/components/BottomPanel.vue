<script setup lang="ts">
import { inject, type Ref } from 'vue'
import type { LayoutState } from '../types/layout'

import { ResizeHandle, useResize } from '../components/Resize'

const layoutDetails = inject<Ref<LayoutState>>('layoutDetail')!

const { size, handleResize, handleResizeEnd } = useResize({
  get value() {
    return layoutDetails.value.bottomPanel.height
  },
  set value(value: number) {
    layoutDetails.value.bottomPanel.height = value
  },
})
</script>

<template>
  <div
    v-show="layoutDetails.bottomPanel.open"
    class="w-full flex flex-col bg-[#969696] z-[200]"
    :style="{ height: `${size}px` }"
  >
    <ResizeHandle
      v-show="layoutDetails.bottomPanel.open"
      direction="column"
      position="forward"
      @resize="handleResize"
      @resizeend="handleResizeEnd"
    />

    <div
      v-show="layoutDetails.bottomPanel.open"
      class="flex-1 overflow-hidden"
    >
      <slot></slot>
    </div>
  </div>
</template>
