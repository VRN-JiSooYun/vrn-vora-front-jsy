<script setup lang="ts">
import {
  inject,
  useTemplateRef,
  watchEffect,
  type Ref,
  type ShallowRef,
} from 'vue'
import SimpleBar from 'simplebar-vue'
import { DefaultLayout, type Layout } from '../types/layout'

import { ResizeHandle, useResize } from '../components/Resize'
import IconButton from './Button/IconButton.vue'
import { hasSlotContent } from '../utils/vue-slot'
import { useElementBounding } from '@vueuse/core'

const layoutDetails = inject<Ref<Layout>>('layoutDetail')!

const { size, handleResize, handleResizeEnd, forceUpdate } = useResize(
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

watchEffect(() => {
  if (layoutDetails.value.bottomPanel.height === 0) {
    layoutDetails.value.bottomPanel.open = false
    layoutDetails.value.bottomPanel.height = DefaultLayout.bottomPanel.height

    forceUpdate()
  }
})

const headerHeight: ShallowRef<number, number> = useElementBounding(
  useTemplateRef('header'),
).height
</script>

<template>
  <Transition>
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
        v-show="layoutDetails.bottomPanel.open && size > 0"
        class="flex-1"
      >
        <div
          ref="header"
          class="w-full p-1.5 pl-2.5 flex flex-row justify-between items-center"
        >
          <div>
            <!-- left side -->
            <slot name="menu"></slot>
          </div>

          <div class="flex flex-row items-center">
            <!-- right side -->

            <slot name="detail-buttons"></slot>

            <div
              v-if="hasSlotContent($slots['detail-buttons'])"
              class="mx-1 w-0 border-l border-white/30 inline-block h-4 align-middle"
            ></div>

            <IconButton
              preset="default"
              category="codicon"
              name="close"
              title="Close BottomPanel"
              @click="layoutDetails.bottomPanel.open = false"
            />
          </div>
        </div>

        <SimpleBar
          class="flex-1"
          :style="{ height: `${size - headerHeight}px` }"
        >
          <slot name="detail"></slot>
        </SimpleBar>
      </div>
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
  transform: translateY(40px);
}
</style>
