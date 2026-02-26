<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { IconButton } from '@vrn-vora-front/components-base'
import { PluginContext } from 'molstar/lib/mol-plugin/context'
import { PluginSpec } from 'molstar/lib/mol-plugin/spec'
import { PluginConfig } from 'molstar/lib/mol-plugin/config'
import type { StateObjectSelector } from 'molstar/lib/mol-state'
import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'

const props = defineProps<{
  open: boolean
  pdbId: string
  chainCount: number
}>()

const emit = defineEmits<{
  close: []
}>()

const containerRef = ref<HTMLDivElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const loading = ref(false)
const errorMessage = ref('')

const readonlyMolstarSpec: PluginSpec = {
  actions: [],
  behaviors: [],
  animations: [],
  canvas3d: {
    postprocessing: {
      occlusion: { name: 'off', params: {} },
      shadow: { name: 'off', params: {} },
      outline: { name: 'off', params: {} },
      dof: { name: 'off', params: {} },
    },
  },
  config: [
    [PluginConfig.VolumeStreaming.Enabled, false],
    [PluginConfig.General.PixelScale, 0.75],
    [PluginConfig.General.PickScale, 0.1],
  ],
}

let plugin: PluginContext | null = null
let loadedData:
  | StateObjectSelector<PluginStateObject.Data.String | PluginStateObject.Data.Binary>
  | undefined
let loadRequestId = 0

function onKeydown(event: KeyboardEvent) {
  if (!props.open) return
  if (event.key !== 'Escape') return
  emit('close')
}

async function disposePlugin() {
  try {
    plugin?.dispose()
  } catch (error) {
    console.warn('[ReadonlyMolstarOverlay] dispose failed', error)
  }
  plugin = null
  loadedData = undefined
}

async function initPlugin() {
  if (plugin != null) return
  if (canvasRef.value == null || containerRef.value == null) return

  const nextPlugin = new PluginContext(readonlyMolstarSpec)
  await nextPlugin.init()
  await nextPlugin.initViewerAsync(canvasRef.value, containerRef.value)
  nextPlugin.handleResize()
  plugin = nextPlugin
}

async function loadPdb(id: string) {
  const requestId = ++loadRequestId
  if (!id) return
  loading.value = true
  errorMessage.value = ''

  try {
    await disposePlugin()
    await initPlugin()
    if (plugin == null) return

    const url = `https://models.rcsb.org/${id.toLowerCase()}.bcif`
    loadedData = (await plugin.builders.data.download(
      { url, label: id.toUpperCase(), isBinary: true },
      { state: { isGhost: true }, tags: [] },
    )) as StateObjectSelector<
      PluginStateObject.Data.String | PluginStateObject.Data.Binary
    >

    const trajectory = await plugin.builders.structure.parseTrajectory(
      loadedData,
      'mmcif',
    )

    await plugin.builders.structure.hierarchy.applyPreset(trajectory, 'default', {
      representationPreset: 'polymer-cartoon',
    })
  } catch (error) {
    if (requestId === loadRequestId) {
      errorMessage.value = `로드 실패: ${id.toUpperCase()}`
      console.error('[ReadonlyMolstarOverlay] load failed', error)
    }
  } finally {
    if (requestId === loadRequestId) {
      loading.value = false
    }
  }
}

watch(
  () => [props.open, props.pdbId] as const,
  async ([open, pdbId], prev) => {
    const [prevOpen, prevPdbId] = prev ?? [undefined, undefined]
    if (!open) {
      loadRequestId += 1
      await disposePlugin()
      return
    }

    if (open === prevOpen && pdbId === prevPdbId) return

    await nextTick()
    await loadPdb(pdbId)
  },
  { immediate: true },
)

onBeforeUnmount(async () => {
  window.removeEventListener('keydown', onKeydown)
  await disposePlugin()
})

watch(
  () => props.open,
  (open) => {
    if (open) {
      window.addEventListener('keydown', onKeydown)
    } else {
      window.removeEventListener('keydown', onKeydown)
    }
  },
  { immediate: true },
)
</script>

<template>
  <div
    v-if="open"
    class="absolute inset-0 z-[2500] bg-black/70 flex items-center justify-center"
  >
    <div class="w-[92vw] h-[90vh] bg-[#1f272c] border border-white/20 rounded shadow-xl flex flex-col">
      <div class="h-12 px-3 flex items-center justify-between border-b border-white/20">
        <div class="text-sm text-white font-semibold">
          Read-Only Large Structure ({{ pdbId.toUpperCase() }}, chains: {{ chainCount }})
        </div>
        <div class="flex items-center gap-2">
          <span
            v-if="loading"
            class="text-[12px] text-[#ffcc80]"
          >
            Loading...
          </span>
          <IconButton
            preset="toolbar"
            category="codicon"
            name="close"
            title="Close"
            @click="emit('close')"
          />
        </div>
      </div>

      <div
        v-if="errorMessage"
        class="px-3 py-1 text-[12px] text-[#ff9b9b] border-b border-white/10"
      >
        {{ errorMessage }}
      </div>

      <div
        ref="containerRef"
        class="relative flex-1 min-h-0"
      >
        <div
          v-if="loading"
          class="absolute inset-0 z-10 flex items-center justify-center bg-black/35 pointer-events-none"
        >
          <div class="flex flex-col items-center gap-2 text-white">
            <div class="size-10 border-4 border-white/30 border-t-white rounded-full animate-spin" />
            <span class="text-[12px]">Loading...</span>
          </div>
        </div>
        <canvas
          ref="canvasRef"
          class="w-full h-full"
        />
      </div>
    </div>
  </div>
</template>
