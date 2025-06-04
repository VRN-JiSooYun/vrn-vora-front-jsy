<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import { onClickOutside } from '@vueuse/core'

defineEmits<{
  undo: []
  redo: []
}>()

const isCommandCenterOpen = ref(false)

onClickOutside(useTemplateRef('dialog'), () => {
  isCommandCenterOpen.value = false
})
</script>

<template>
  <div
    class="max-w-[500px] h-full relative content-center"
    style="margin: 0 auto"
  >
    <div
      class="absolute mr-[12px] top-0 right-full h-full flex flex-row gap-[10px] align-middle"
    >
      <vscode-icon
        class="align-center"
        style="align-content: center"
        name="discard"
        action-icon
        @click="$emit('undo')"
      ></vscode-icon>
      <vscode-icon
        class="align-center"
        style="align-content: center"
        name="redo"
        action-icon
        @click="$emit('redo')"
      ></vscode-icon>
    </div>

    <div
      class="relative w-full h-[30px] border-[#ff934a] border-solid border-[1px] rounded-[5px] bg-white/5 content-center text-center cursor-pointer hover:border-[#ff934a] hover:bg-white/15 text-[#ffc7a2] hover:text-white"
      @click="isCommandCenterOpen = true"
    >
      <span class="flex flex-row items-center justify-center gap-1">
        <span class="codicon codicon-search" />
        <span> Workspace </span>
      </span>

      <div
        v-if="isCommandCenterOpen"
        ref="dialog"
        class="absolute -top-[1px] left-0 right-0 h-max min-h-[200px] bg-red-900"
        style="width: calc(100% + 20px)"
      ></div>
    </div>

    <!-- Copilot section, VORA + LLM?  -->
  </div>
</template>

<style scoped></style>
