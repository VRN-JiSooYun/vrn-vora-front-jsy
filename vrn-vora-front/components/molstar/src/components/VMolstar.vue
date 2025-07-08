<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'
import { PluginContext } from 'molstar/lib/mol-plugin/context'
import { DefaultPluginSpec, type PluginSpec } from 'molstar/lib/mol-plugin/spec'
import { PluginConfig } from 'molstar/lib/mol-plugin/config'

const emit = defineEmits<{
  init: [plugin: PluginContext]
}>()

const containerRef = useTemplateRef('container')
const canvasRef = useTemplateRef('canvas')

const MySpec: PluginSpec = {
  ...DefaultPluginSpec(),
  config: [[PluginConfig.VolumeStreaming.Enabled, false]],
}

const plugin = new PluginContext(MySpec)

onMounted(() => {
  plugin.handleResize()

  plugin
    .init()
    .then(() => {
      const result = plugin.initViewer(canvasRef.value!, containerRef.value!)

      // for debugging purposes
      // @ts-expect-error global variable
      window.plugin = plugin

      if (result) {
        emit('init', plugin)
      } else {
        throw new Error('on initViewer failed')
      }
    })
    .catch((error) => {
      console.error('Error initializing mol* viewer:', error)
    })
})
onBeforeUnmount(() => {
  plugin.dispose()
})

defineExpose({
  plugin,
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
