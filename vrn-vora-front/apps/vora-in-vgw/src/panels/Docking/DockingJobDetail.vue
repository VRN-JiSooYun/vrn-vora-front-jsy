<script setup lang="ts">
import { computed } from 'vue'
import { useLayoutStore } from '../../stores/layout'

/**
 * Type for layout$.layout.bottomPanel.activeDetail when active is 'dockingjob'
 */
export type DockingJobDetailActiveDetail = {
  queue: any[]
}

const layout$ = useLayoutStore()

const jobId = computed(() => {
  if (layout$.layout.bottomPanel.active !== 'dockingjob') return null
  // @ts-expect-error fast development
  return layout$.layout.bottomPanel.activeDetail?.id ?? null
})

// const query
</script>

<template>
  <div v-if="jobId">DockingJobDetail: {{ jobId }}</div>
</template>
