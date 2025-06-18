<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'
import { PluginContext } from 'molstar/lib/mol-plugin/context'
import { DefaultPluginSpec, type PluginSpec } from 'molstar/lib/mol-plugin/spec'
import { PluginConfig } from 'molstar/lib/mol-plugin/config'

const containerRef = useTemplateRef('molstar-container')
const canvasRef = useTemplateRef('molstar-canvas')

let plugin: PluginContext | null = null

onMounted(async () => {
  const MySpec: PluginSpec = {
    ...DefaultPluginSpec(),
    config: [[PluginConfig.VolumeStreaming.Enabled, false]],
  }

  plugin = new PluginContext(MySpec)

  plugin.handleResize()

  onBeforeUnmount(() => {
    plugin?.dispose()
  })

  await plugin.init()

  if (!plugin.initViewer(canvasRef.value!, containerRef.value!)) {
    console.error('Failed to initialize mol* viewer')
    return
  }

  window.dispatchEvent(
    new CustomEvent('molstarready', {
      detail: { plugin },
    }),
  )

  // @ts-expect-error why
  window.plugin = plugin
})
</script>

<template>
  <div
    ref="molstar-container"
    style="position: relative; width: 100%; height: 100%"
  >
    <canvas ref="molstar-canvas"></canvas>
  </div>
</template>
