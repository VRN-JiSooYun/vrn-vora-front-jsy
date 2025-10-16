<script setup lang="ts">
import { inject, watchEffect, type Ref } from 'vue'
import { DefaultLayout, type Layout } from '../../types/layout'

import { ResizeHandle, useResize } from '../../components/Resize'

const layoutDetails = inject<Ref<Layout>>('layoutDetail')!

const { size, handleResize, handleResizeEnd, forceUpdate } = useResize(
  {
    get value() {
      return layoutDetails.value.rightPanel.width
    },
    set value(value: number) {
      layoutDetails.value.rightPanel.width = value
    },
  },
  {
    min: 320,
    max: 800,
  },
)

watchEffect(() => {
  if (layoutDetails.value.rightPanel.width === 0) {
    layoutDetails.value.rightPanel.open = false
    layoutDetails.value.rightPanel.width = DefaultLayout.rightPanel.width

    forceUpdate()
  }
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

    <Transition>
      <section
        v-show="layoutDetails.rightPanel.open"
        class="flex-1 overflow-hidden bg-linear-to-r from-[#9a9a9abb] to-[#9a9a9aee]"
        :style="{ width: `${size}px` }"
      >
        <slot name="detail"></slot>
      </section>
    </Transition>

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

<style scoped lang="css">
.v-enter-active,
.v-leave-active {
  transition: all 0.05s ease-out;
}

.v-enter-from,
.v-leave-to {
  transform: translateX(30px);
}
</style>
