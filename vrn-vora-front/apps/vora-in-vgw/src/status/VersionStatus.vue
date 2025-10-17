<script setup lang="ts">
const appVersion = __APP_VERSION__ ?? 'unknown'
const buildDate = __APP_BUILD_DATE__
  ? new Date(__APP_BUILD_DATE__).toLocaleString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  : 'unknown'
</script>

<template>
  <div
    class="ml-1 ibm-plex-mono text-xs text-white"
    :title="`Build Date: ${buildDate}`"
  >
    v{{ appVersion }}
  </div>
</template>
