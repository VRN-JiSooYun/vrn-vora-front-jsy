<script setup lang="ts">
import { computed } from 'vue'
import { useMemory } from '@vueuse/core'
import IconButton from './Button/IconButton.vue'

const { memory, isSupported } = useMemory()

const usage = computed(() => {
  if (
    !isSupported.value ||
    memory.value == null ||
    memory.value.usedJSHeapSize == null ||
    memory.value.jsHeapSizeLimit == null
  ) {
    return null
  }

  return {
    percentage: Math.trunc(
      (memory.value.usedJSHeapSize / memory.value.jsHeapSizeLimit) * 100,
    ),
    megabytes: Math.trunc(memory.value.usedJSHeapSize / 1024 / 1024),
  }
})
</script>

<template>
  <footer
    role="status"
    class="h-[22px] w-full flex flex-col text-sm bg-[#ff6500] z-[500] relative"
    style="--vscode-icon-foreground: rgba(255, 255, 255, 0.8)"
  >
    <div
      v-if="usage"
      class="absolute left-0 top-0 h-full flex items-center justify-end pl-1 py-[1px]"
      :title="`Memory Usage: ${usage.megabytes} MB (${usage.percentage}%)`"
    >
      <div class="relative w-[100px] h-full border-[2px] border-white/50">
        <div
          class="absolute left-0 top-0 h-full bg-white/30"
          :style="{
            width: `${usage.percentage}%`,
          }"
        ></div>

        <span class="absolute right-0 h-full text-white/60 text-[10px]">
          {{ usage.percentage }} %
        </span>
      </div>
    </div>

    <slot></slot>

    <div
      class="absolute right-0 top-0 h-full flex items-center justify-end pr-1"
    >
      <IconButton
        preset="default"
        category="codicons"
        name="bell"
        title="Start Debugging"
      />
    </div>
  </footer>
</template>
