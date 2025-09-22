<script setup lang="ts">
import { computed } from 'vue'
import { useMemory } from '@vueuse/core'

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
  <div
    v-if="usage"
    class="h-full flex items-center justify-end pl-1 py-[2px]"
    :title="`Memory Usage: ${usage.megabytes} MB (${usage.percentage}%)`"
  >
    <div class="relative w-[60px] h-full border-[2px] border-white/70">
      <div
        class="absolute left-0 top-0 h-full bg-white/40"
        :style="{
          width: `${usage.percentage}%`,
        }"
      ></div>

      <span class="absolute right-0 h-full text-white text-[10px]">
        {{ usage.percentage }} %
      </span>
    </div>
  </div>
</template>
