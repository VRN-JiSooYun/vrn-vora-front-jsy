<script setup lang="ts">
import { inject, type Ref } from 'vue'
import type { Layout } from '../types/layout'

import { ResizeHandle, useResize } from '../components/Resize'
import IconButton from './Button/IconButton.vue'

const layoutDetails = inject<Ref<Layout>>('layoutDetail')!

const { size, handleResize, handleResizeEnd } = useResize(
  {
    get value() {
      return layoutDetails.value.bottomPanel.height
    },
    set value(value: number) {
      layoutDetails.value.bottomPanel.height = value
    },
  },
  {
    min: 120,
    max: 400,
  },
)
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
      <div
        class="w-full p-1.5 pl-2.5 flex flex-row justify-between items-center"
      >
        <div>
          <!-- left side -->
          <slot name="menu"></slot>
        </div>

        <div>
          <!-- right side -->
          <IconButton
            preset="default"
            category="codicon"
            name="close"
            title="Close BottomPanel"
            @click="layoutDetails.bottomPanel.open = false"
          />
        </div>
      </div>

      <div>
        <slot name="detail"></slot>
      </div>
    </div>
  </div>
</template>
