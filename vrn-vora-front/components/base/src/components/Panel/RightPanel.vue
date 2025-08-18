<script setup lang="ts">
import { inject, type Ref } from 'vue'
import type { Layout } from '../../types/layout'

import { ResizeHandle, useResize } from '../../components/Resize'

const state = inject<Ref<Layout>>('layoutDetail')!

const { size, handleResize, handleResizeEnd } = useResize(
  {
    get value() {
      return state.value.rightPanel.width
    },
    set value(value: number) {
      state.value.rightPanel.width = value
    },
  },
  {
    min: 180,
    max: 800,
  },
)
</script>

<template>
  <div class="h-full flex flex-row z-[300] shadow-sm/10">
    <ResizeHandle
      v-show="state.rightPanel.open"
      direction="row"
      position="forward"
      @resize="handleResize"
      @resizeend="handleResizeEnd"
    />

    <section
      v-show="state.rightPanel.open"
      class="flex-1 overflow-hidden bg-linear-to-r from-[#9a9a9abb] to-[#9a9a9aee]"
      :style="{ width: `${size}px` }"
    >
      <slot name="detail"></slot>
    </section>

    <nav
      class="flex flex-col justify-between items-center py-3 w-[48px] bg-linear-to-br from-[#595959dd] to-[#595959] border-l-[1px] border-[#898989]"
    >
      <div class="flex flex-col items-center gap-4">
        <slot name="menu-top"></slot>
      </div>
      <div class="flex flex-col items-center gap-4">
        <slot name="menu-bottom"></slot>
      </div>
    </nav>
  </div>
</template>
