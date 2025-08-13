<script setup lang="ts">
import ResizeHandle from '../Resize/ResizeHandle.vue'

defineProps<{
  open: boolean
  resizable: boolean
  height: number
}>()
</script>

<template>
  <div>
    <div class=""></div>
    <div></div>
  </div>
  <ResizeHandle
    v-if="open && resizable"
    direction="column"
    position="backward"
  />
</template>
