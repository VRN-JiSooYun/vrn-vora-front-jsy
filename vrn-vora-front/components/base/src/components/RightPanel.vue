<script setup lang="ts">
import { inject, type Ref } from 'vue'
import { type LayoutDetails } from '../types/LayoutDetails'

import { ResizeHandle, useResize } from './Resize'

const layoutDetails = inject<Ref<LayoutDetails>>('layoutDetail')!

const { size, handleResize, handleResizeEnd } = useResize({
  get value() {
    return layoutDetails.value.rightPanel.width
  },
  set value(value: number) {
    layoutDetails.value.rightPanel.width = value
  },
})
</script>

<template>
  <div class="h-full bg-sky-400 flex flex-row">
    <ResizeHandle
      v-show="layoutDetails.rightPanel.open"
      direction="row"
      position="forward"
      @resize="handleResize"
      @resizeend="handleResizeEnd"
    />

    <section
      v-show="layoutDetails.rightPanel.open"
      class="flex-1 overflow-hidden"
      :style="{ width: `${size}px` }"
    >
      <slot name="detail"></slot>
    </section>

    <nav
      class="w-16 bg-amber-100"
      @click.self="
        layoutDetails.rightPanel.open = !layoutDetails.rightPanel.open
      "
    >
      <slot name="menu"></slot>
    </nav>
  </div>
</template>
