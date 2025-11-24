<script setup lang="ts">
import { inject, watchEffect, type Ref } from 'vue'
import { DefaultLayout, type Layout } from '../../types/layout'

import { ResizeHandle, useResize } from '../Resize'

const layoutDetails = inject<Ref<Layout>>('layoutDetail')!

const { size, handleResize, handleResizeEnd, forceUpdate } = useResize(
  {
    get value() {
      return layoutDetails.value.topPanel.height
    },
    set value(value: number) {
      layoutDetails.value.topPanel.height = value
    },
  },
  {
    min: 46,
    max: 400,
  },
)

watchEffect(() => {
  if (layoutDetails.value.topPanel.height === 0) {
    layoutDetails.value.topPanel.open = false
    layoutDetails.value.topPanel.height = DefaultLayout.topPanel.height
  }
  forceUpdate()
})
</script>

<template>
  <Transition>
    <div
      v-show="layoutDetails.topPanel.open"
      class="w-full flex flex-col bg-[#c9c9c9] z-200"
      :style="{ height: `${size}px` }"
    >
      <div :style="{ height: `${size}px` }">
        <slot />
      </div>
      <ResizeHandle
        v-show="layoutDetails.topPanel.open"
        direction="column"
        position="backward"
        @resize="handleResize"
        @resizeend="handleResizeEnd"
      />
    </div>
  </Transition>
</template>

<style scoped lang="css">
.v-enter-active,
.v-leave-active {
  transition: all 0.05s ease-out;
}

.v-enter-from,
.v-leave-to {
  transform: translateY(-40px);
}
</style>
