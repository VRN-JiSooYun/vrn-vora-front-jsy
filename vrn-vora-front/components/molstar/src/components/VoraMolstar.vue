<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'
import { VoraMolstarController } from '../VoraMolstarController'

const emit = defineEmits<{
  init: [wrapper: VoraMolstarController]
}>()

const containerRef = useTemplateRef('container')
const canvasRef = useTemplateRef('canvas')

onMounted(() => {
  const wrapper = new VoraMolstarController(
    canvasRef.value!,
    containerRef.value!,
  )
  wrapper.events.addEventListener(
    'init',
    () => {
      emit('init', wrapper)
    },
    { once: true },
  )

  onBeforeUnmount(() => wrapper.plugin.dispose())
})
</script>

<template>
  <div
    ref="container"
    style="position: relative; width: 100%; height: 100%"
  >
    <canvas ref="canvas"></canvas>
  </div>
</template>
