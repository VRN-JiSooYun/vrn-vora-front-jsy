<script setup lang="ts">
import { inject, type Ref } from 'vue'
import type { Layout } from '../types/layout'

import { ResizeHandle, useResize } from '../components/Resize'

const layoutDetails = inject<Ref<Layout>>('layoutDetail')!

const { size, handleResize, handleResizeEnd } = useResize(
  {
    get value() {
      return layoutDetails.value.leftPanel.width
    },
    set value(value: number) {
      layoutDetails.value.leftPanel.width = value
    },
  },
  {
    min: 180,
    max: 400,
  },
)
</script>

<template>
  <div class="h-full flex flex-row z-[300] shadow-sm/10">
    <nav
      class="w-[48px] bg-linear-to-bl from-[#595959dd] to-[#595959] border-r-[1px] border-[#898989]"
    >
      <slot name="menu"></slot>
    </nav>

    <section
      v-show="layoutDetails.leftPanel.open"
      class="flex-1 overflow-hidden bg-linear-to-l from-[#9a9a9abb] to-[#9a9a9aee]"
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
