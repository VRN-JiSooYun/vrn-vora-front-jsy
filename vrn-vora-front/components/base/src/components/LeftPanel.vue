<script setup lang="ts">
import { inject, type Ref } from 'vue'
import { type LayoutDetails } from '../types/LayoutDetails'

import { ResizeHandle, useResize } from './Resize'

const layoutDetails = inject<Ref<LayoutDetails>>('layoutDetail')!

const { size, handleResize, handleResizeEnd } = useResize({
  get value() {
    return layoutDetails.value.leftPanel.width
  },
  set value(value: number) {
    layoutDetails.value.leftPanel.width = value
  },
})
</script>

<template>
  <div class="h-full flex flex-row bg-amber-400">
    <nav
      class="w-16 bg-amber-100"
      @click.self="layoutDetails.leftPanel.open = !layoutDetails.leftPanel.open"
    >
      <slot name="menu"></slot>
    </nav>

    <section
      v-show="layoutDetails.leftPanel.open"
      class="flex-1 overflow-hidden"
      :style="{ width: `${size}px` }"
    >
      <slot name="detail"></slot>
    </section>

    <ResizeHandle
      v-show="layoutDetails.leftPanel.open"
      direction="row"
      position="backward"
      @resize="handleResize"
      @resizeend="handleResizeEnd"
    />
  </div>
</template>
