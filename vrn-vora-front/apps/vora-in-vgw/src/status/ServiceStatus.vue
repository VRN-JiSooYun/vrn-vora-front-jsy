<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { dockingClient } from '../clients/DockingClient'
import { superposeClient } from '../clients/SuperposeClient'

const dockingServerHealth = ref<['Docking', boolean, Date]>()
const superposeServerHealth = ref<['Superpose', boolean, Date]>()

const allServiceHealth = [dockingServerHealth, superposeServerHealth] as const

const shortStatus = computed(() => {
  if (allServiceHealth.some((s) => s.value === undefined)) {
    return 'CHECKING'
  } else if (allServiceHealth.every((s) => s.value?.[1] === true)) {
    return 'ALL_OK'
  } else {
    return 'SOME_DOWN'
  }
})

function checkServicesHealth() {
  dockingClient
    .health()
    .then(() => {
      dockingServerHealth.value = ['Docking', true, new Date()]
    })
    .catch(() => {
      dockingServerHealth.value = ['Docking', false, new Date()]
    })
  superposeClient
    .health()
    .then(() => {
      superposeServerHealth.value = ['Superpose', true, new Date()]
    })
    .catch(() => {
      superposeServerHealth.value = ['Superpose', false, new Date()]
    })
}

onMounted(() => {
  checkServicesHealth()
  const id = setInterval(checkServicesHealth, 10000)

  onUnmounted(() => clearInterval(id))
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
        allServiceHealth
          .filter((s) => s.value?.[1] === false)
          .map((s) => s.value![0])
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
