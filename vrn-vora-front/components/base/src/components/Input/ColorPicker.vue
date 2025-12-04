<script setup lang="ts">
import { ref, onMounted, watch, computed, useTemplateRef } from 'vue'
import { useResizeObserver } from '@vueuse/core'
import { hexToHsv, hsvToHex } from './Color'

const props = defineProps<{
  color?: `#${string}`
}>()

// const model = defineModel<string>()
const emit = defineEmits<{
  change: [hexStyle: `#${string}`]
}>()

const svCanvasContainerRef = useTemplateRef('svCanvasContainer')
const svCanvasRef = useTemplateRef('svCanvas')

// HSV 상태
const hue = ref(0) // 0-360
const saturation = ref(100) // 0-100 (x)
const value = ref(100) // 0-100 (y, 밝기)

watch(
  () => props.color,
  () => {
    if (props.color == null) return

    const hsv = hexToHsv(props.color)
    if (hsv == null) return

    hue.value = hsv.h
    saturation.value = hsv.s
    value.value = hsv.v

    drawSVCanvas()
  },
  { immediate: true },
)

watch(hue, () => drawSVCanvas())
const hexColor = computed(() =>
  hsvToHex(hue.value, saturation.value, value.value),
)
watch(hexColor, (color) => {
  emit('change', color as `#${string}`)
})

function drawSVCanvas() {
  const canvas = svCanvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const width = canvas.width
  const height = canvas.height

  // 기본: 선택된 hue 색으로 채우기 (중간 lightness 느낌 위해 HSL 사용)
  ctx.fillStyle = `hsl(${hue.value}, 100%, 50%)`
  ctx.fillRect(0, 0, width, height)

  // 좌->우 흰색 그라데이션 (채도 감소)
  const gradWhite = ctx.createLinearGradient(0, 0, width, 0)
  gradWhite.addColorStop(0, '#ffffff')
  gradWhite.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = gradWhite
  ctx.fillRect(0, 0, width, height)

  // 위->아래 검은색 (명도 감소)
  const gradBlack = ctx.createLinearGradient(0, 0, 0, height)
  gradBlack.addColorStop(0, 'rgba(0,0,0,0)')
  gradBlack.addColorStop(1, '#000000')
  ctx.fillStyle = gradBlack
  ctx.fillRect(0, 0, width, height)

  // 선택 포인터
  const x = (saturation.value / 100) * width
  const y = ((100 - value.value) / 100) * height
  ctx.beginPath()
  ctx.arc(x, y, 8, 0, Math.PI * 2)
  ctx.lineWidth = 2
  ctx.strokeStyle = '#fff'
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(x, y, 6, 0, Math.PI * 2)
  ctx.strokeStyle = '#000'
  ctx.stroke()
}

function setCanvasSize() {
  const canvas = svCanvasRef.value
  if (!canvas) return
  // 실제 픽셀 크기 설정 (CSS 크기 기반)
  const rect = canvas.getBoundingClientRect()
  canvas.width = rect.width
  canvas.height = rect.height
  drawSVCanvas()
}

function handlePointer(e: PointerEvent) {
  const canvas = svCanvasRef.value
  if (!canvas) return

  canvas.setPointerCapture(e.pointerId)

  const rect = canvas.getBoundingClientRect()
  const x = Math.min(Math.max(e.clientX - rect.left, 0), rect.width)
  const y = Math.min(Math.max(e.clientY - rect.top, 0), rect.height)
  saturation.value = (x / rect.width) * 100
  value.value = 100 - (y / rect.height) * 100
  drawSVCanvas()
}

function onPointerDown(e: PointerEvent) {
  const canvas = svCanvasRef.value
  if (canvas == null) return

  handlePointer(e)

  const ab = new AbortController()

  canvas.addEventListener('pointermove', handlePointer, { signal: ab.signal })
  canvas.addEventListener('pointerup', () => ab.abort(), { signal: ab.signal })
}

function copyHexToClipboard() {
  navigator.clipboard.writeText(hexColor.value)
}

onMounted(() => setCanvasSize())
useResizeObserver(svCanvasContainerRef, () => setCanvasSize())
</script>

<template>
  <div class="flex flex-col gap-2 select-none">
    <div
      ref="svCanvasContainer"
      class="relative w-full h-full rounded overflow-hidden cursor-crosshair"
    >
      <canvas
        ref="svCanvas"
        class="w-full h-full"
        @pointerdown="onPointerDown"
      ></canvas>
    </div>

    <div class="flex items-center gap-2">
      <input
        v-model.number="hue"
        type="range"
        min="0"
        max="360"
        class="flex-1"
        :style="{
          background:
            'linear-gradient(to right,' +
            Array.from(
              { length: 13 },
              (_, i) => `hsl(${i * 30},100%,50%)`,
            ).join(',') +
            ')',
        }"
      />
      <div
        class="size-4 rounded cursor-copy hover:outline hover:active:outline-2"
        :style="{ background: hexColor }"
        :title="`Copy ${hexColor} to clipboard`"
        @click="copyHexToClipboard"
      ></div>
    </div>
  </div>
</template>

<style scoped>
input[type='range'] {
  appearance: initial;
  -webkit-appearance: none;
  height: 12px;
  border-radius: 2px;
  outline: none;
  cursor: pointer;
}
input[type='range']::-webkit-slider-thumb,
input[type='range']::-moz-range-thumb {
  -webkit-appearance: none;
  width: 8px;
  height: 16px;
  background: v-bind(hexColor);
  border: 2px solid #000;
  border-radius: 0%;
  cursor: grab;
}

input[type='range']:active::-webkit-slider-thumb,
input[type='range']:active::-moz-range-thumb {
  cursor: grabbing;
}
</style>
