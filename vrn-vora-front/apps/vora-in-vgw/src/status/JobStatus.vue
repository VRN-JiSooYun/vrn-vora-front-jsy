<script setup lang="ts">
import { computed } from 'vue'
import { useDockingRunning } from '../queries/docking'

const dockingRunning = useDockingRunning()

const count = computed(() => {
  return dockingRunning.data?.value?.row_count ?? 0
})
</script>

<template>
  <span
    class="h-full google-sans-code ml-1 content-center text-xs text-white px-1"
  >
    <template v-if="count > 0">
      {{ count }} running job <span v-if="count > 1">s</span>
    </template>
    <template v-else> No running job </template>
  </span>
</template>
