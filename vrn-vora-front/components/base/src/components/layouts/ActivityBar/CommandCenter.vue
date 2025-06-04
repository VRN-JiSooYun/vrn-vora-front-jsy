<script setup lang="ts">
import { onClickOutside, useEventListener } from '@vueuse/core'
import { onMounted, useTemplateRef } from 'vue'

const emit = defineEmits<{
  close: []
}>()

const dialogRef = useTemplateRef('container')
onClickOutside(dialogRef, () => emit('close'))
useEventListener(
  window,
  'keydown',
  (event) => {
    switch (true) {
      case event.code === 'Escape':
        emit('close')
        break
      case event.ctrlKey &&
        event.code === 'SOMETHING MUST BE PREVENTED BEFORE GLOBAL SHORTCUTS':
        // TODO
        event.stopPropagation()
        break

      default:
        break
    }
  },
  { capture: true },
)

const inputRef = useTemplateRef('input')
onMounted(() => inputRef.value?.focus())
</script>

<template>
  <div
    ref="container"
    class="absolute -top-[2px] -left-[30px] right-0 h-max min-h-[200px] bg-[#ff6500] rounded-md border-[#ff934a] shadow-xl border-[1px] p-2"
    style="width: calc(100% + 60px)"
  >
    <input
      ref="input"
      placeholder="Search in workspace"
      type="text"
      class="w-full pl-2 bg-[#ff934a] rounded-[3px] text-white"
    />
  </div>
</template>

<style scoped></style>
