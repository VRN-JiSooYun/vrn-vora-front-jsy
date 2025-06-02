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
  <div class="h-full flex flex-row z-[300] shadow-sm/10">
    <ResizeHandle
      v-show="layoutDetails.rightPanel.open"
      direction="row"
      position="forward"
      @resize="handleResize"
      @resizeend="handleResizeEnd"
    />

    <section
      v-show="layoutDetails.rightPanel.open"
      class="flex-1 overflow-hidden bg-[#a0a0a0]"
      :style="{ width: `${size}px` }"
    >
      <slot name="detail"></slot>
    </section>

    <nav
      class="w-[48px] bg-[#a0a0a0] border-l-[1px] border-[#b8b8b8]"
      @click.self="
        layoutDetails.rightPanel.open = !layoutDetails.rightPanel.open
      "
    >
      <slot name="menu"></slot>
    </nav>
  </div>
</template>
