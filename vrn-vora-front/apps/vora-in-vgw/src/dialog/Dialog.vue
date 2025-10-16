<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { useTemplateRef, watchEffect } from 'vue'
import { IconButton } from '@vrn-vora-front/components-base'
import type { useDialog } from './useDialog'

const props = defineProps<{
  title: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dialog: ReturnType<typeof useDialog<any, any, any>>
}>()

const container = useTemplateRef('container')
watchEffect(() => {
  if (container.value == null) return

  if (props.dialog.isRevealed.value) {
    container.value.showModal()
  } else {
    container.value.close()
  }
})
</script>

<template>
  <Transition>
    <dialog
      v-if="dialog.isRevealed.value"
      ref="container"
      closedby="any"
      class="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-xl/30 shadow-black-500 backdrop:bg-black/25 pointer-events-auto select-none rounded-md border-2 border-black/80 divide divide-y flex flex-col"
      v-bind="$attrs"
      @close="dialog.close"
    >
      <div
        class="bg-[#adadad] flex flex-row justify-between items-center px-2 py-1 text-sm font-bold"
      >
        <span>
          {{ title }}
        </span>

        <IconButton
          preset="default"
          category="codicon"
          name="close"
          @click="container?.close()"
        />
      </div>
      <div class="flex-1 bg-[#dcdcdc] overflow-y-auto">
        <slot />
      </div>
      <div
        v-if="$slots.footer"
        class="bg-[#adadad]"
      >
        <slot name="footer" />
      </div>
    </dialog>
  </Transition>
</template>

<style scoped lang="css">
.v-enter-active {
  transition: opacity 0.2s ease;
}
.v-leave-active {
  transition: opacity 0.15s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
}
</style>
