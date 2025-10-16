<script setup lang="ts">
import { inject, watchEffect, type Ref } from 'vue'
import { DefaultLayout, type Layout } from '../../types/layout'

import { ResizeHandle, useResize } from '../Resize'

const layoutDetails = inject<Ref<Layout>>('layoutDetail')!

const { size, handleResize, handleResizeEnd, forceUpdate } = useResize(
  {
    get value() {
      return layoutDetails.value.leftPanel.width
    },
    set value(value: number) {
      layoutDetails.value.leftPanel.width = value
    },
  },
  {
    min: 240,
    max: 400,
  },
)

watchEffect(() => {
  if (layoutDetails.value.leftPanel.width === 0) {
    layoutDetails.value.leftPanel.open = false
    layoutDetails.value.leftPanel.width = DefaultLayout.leftPanel.width

    forceUpdate()
  }
})
</script>

<template>
  <div class="h-full flex flex-row z-[300] shadow-sm/10">
    <!-- <nav
      class="flex flex-col justify-between items-center py-3 w-[48px] bg-linear-to-bl from-[#595959dd] to-[#595959] border-r-[1px] border-[#898989]"
    >
      <div class="flex flex-col items-center gap-4">
        <slot name="menu-top"></slot>
      </div>
      <div class="flex flex-col items-center gap-4">
        <slot name="menu-bottom"></slot>
      </div>
    </nav> -->

    <Transition>
      <section
        v-show="layoutDetails.leftPanel.open"
        class="flex-1 overflow-hidden bg-linear-to-l from-[#9a9a9abb] to-[#9a9a9aee]"
        :style="{ width: `${size}px` }"
      >
        <slot name="detail"></slot>
      </section>
    </Transition>

    <ResizeHandle
      v-show="layoutDetails.leftPanel.open"
      direction="row"
      position="backward"
      @resize="handleResize"
      @resizeend="handleResizeEnd"
    />
  </div>
</template>

<style scoped lang="css">
.v-enter-active,
.v-leave-active {
  transition: all 0.05s ease-out;
}

.v-enter-from,
.v-leave-to {
  transform: translateX(-30px);
}
</style>
