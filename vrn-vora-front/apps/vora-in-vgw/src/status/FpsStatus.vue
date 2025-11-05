<script setup lang="ts">
import { refThrottled, useFps } from '@vueuse/core'
const fps = useFps()
const throttledFps = refThrottled(fps, 1000)
</script>

<template>
  <div class="ml-1 w-[52px] google-sans-code text-xs text-white">
    {{ throttledFps.toFixed(0) }} FPS
  </div>
</template>
