<script setup lang="ts">
import {
  getCurrentInstance,
  onBeforeUnmount,
  onMounted,
  useTemplateRef,
} from 'vue'
import { VoraMolstar } from '../VoraMolstar'

const emit = defineEmits<{
  init: [wrapper: VoraMolstar]
}>()

const containerRef = useTemplateRef('container')
const canvasRef = useTemplateRef('canvas')

onMounted(() => {
  const comp = getCurrentInstance()

  VoraMolstar.create(canvasRef.value!, containerRef.value!)
    .then((voraMolstar) => {
      emit('init', voraMolstar)
      onBeforeUnmount(() => {
        voraMolstar.plugin.dispose()
      }, comp)
    })
    .catch((error) => {
      console.error('Error initializing VoraMolstar:', error)
    })
})

defineExpose({
  container: containerRef,
})
</script>

<template>
  <div
    ref="container"
    tabindex="0"
    style="position: relative; width: 100%; height: 100%"
  >
    <canvas ref="canvas"></canvas>
  </div>
</template>
