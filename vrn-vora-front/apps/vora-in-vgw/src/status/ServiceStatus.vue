<script setup lang="ts">
import { computed } from 'vue'
import { useServiceStatusStore } from './ServiceStatusStore'

const serviceStatus$ = useServiceStatusStore()

const allServiceHealth = computed(
  () =>
    [
      serviceStatus$.dockingServerHealth,
      serviceStatus$.superposeServerHealth,
      serviceStatus$.voraServerHealth,
    ] as const,
)

const shortStatus = computed(() => {
  if (allServiceHealth.value.some((s) => s === undefined)) {
    return 'CHECKING'
  } else if (allServiceHealth.value.every((s) => s?.isHealthy === true)) {
    return 'ALL_OK'
  } else {
    return 'SOME_DOWN'
  }
})

const title = computed(() => {
  switch (shortStatus.value) {
    case 'CHECKING':
      return 'Checking service statuses...'
    case 'ALL_OK':
      return 'All services are operational.'
    case 'SOME_DOWN':
    default:
      return (
        'Service Down: ' +
        allServiceHealth.value
          .filter((s) => s?.isHealthy === false)
          .map((s) => s?.name)
          .join(', ')
      )
  }
})
</script>

<template>
  <div
    class="pl-2 pr-1.5 h-full grid place-content-center google-sans-code text-xs text-white cursor-pointer"
  >
    <span :title="title">
      <template v-if="shortStatus === 'ALL_OK'"> 🟢 </template>
      <template v-else-if="shortStatus === 'SOME_DOWN'"> 🔴 </template>
      <template v-else> ... </template>
    </span>
  </div>
</template>
