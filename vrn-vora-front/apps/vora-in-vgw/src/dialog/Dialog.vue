<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { onBeforeMount, onMounted, useTemplateRef } from 'vue'

defineProps<{
  title: string
}>()

const dialog = useTemplateRef('dialog')
onMounted(() => {
  if (dialog.value == null) return

  dialog.value.showModal()
  onBeforeMount(() => {
    dialog.value?.close()
  })
})
</script>

<template>
  <dialog
    ref="dialog"
    closedby="any"
    class="bg-red-600 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto select-none rounded-xl flex flex-col"
    v-bind="$attrs"
    @close="console.log"
  >
    <div class="bg-[#c090b1]">
      {{ title }}
      button to close and move feature
    </div>
    <div class="flex-1 bg-amber-400 min-w-[400px] min-h-[200px]">
      <slot />
    </div>
  </dialog>
</template>
