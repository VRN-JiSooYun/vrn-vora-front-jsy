<script setup lang="ts">
import { defineProps, computed } from 'vue'

const props = defineProps<{
  direction: 'row' | 'column'
  position: 'forward' | 'backward'
}>()

const emit = defineEmits<{
  (e: 'resize', diff: number): void
  (e: 'resizeend'): void
}>()

const classes = computed(() => {
  return props.direction === 'row'
    ? {
        container: 'w-0 h-full',
        handle: 'h-full w-2 -left-1 cursor-col-resize',
      }
    : {
        container: 'h-0 w-full',
        handle: 'w-full h-2 -top-1 cursor-row-resize',
      }
})

function handlePointerDown(event: PointerEvent) {
  const handle = event.target as HTMLElement | null
  if (!handle) return

  handle.setPointerCapture(event.pointerId)
  const abortCtrl = new AbortController()

  const origin = props.direction === 'row' ? event.clientX : event.clientY

  const handleResize =
    props.direction === 'row'
      ? props.position === 'forward'
        ? (e: PointerEvent) => {
            emit('resize', e.clientX - origin)
          }
        : (e: PointerEvent) => {
            emit('resize', origin - e.clientX)
          }
      : props.position === 'forward'
        ? (e: PointerEvent) => {
            emit('resize', e.clientY - origin)
          }
        : (e: PointerEvent) => {
            emit('resize', origin - e.clientY)
          }

  function terminateResize(event: PointerEvent) {
    abortCtrl.abort()
    handle!.releasePointerCapture(event.pointerId)
    emit('resizeend')
  }

  handle.addEventListener('pointermove', handleResize, {
    signal: abortCtrl.signal,
  })

  handle.addEventListener('pointercancel', terminateResize, {
    signal: abortCtrl.signal,
  })
  handle.addEventListener('pointerleave', terminateResize, {
    signal: abortCtrl.signal,
  })
  handle.addEventListener('pointerout', terminateResize, {
    signal: abortCtrl.signal,
  })
  handle.addEventListener('pointerup', terminateResize, {
    signal: abortCtrl.signal,
  })
}
</script>

<template>
  <div
    role="handle-container"
    class="relative"
    :class="classes.container"
  >
    <!-- `touch-action: none` must be set for touch-device dragging -->
    <div
      class="absolute touch-none transition-colors delay-150 ease-in hover:bg-sky-500/50"
      :class="classes.handle"
      @pointerdown="handlePointerDown"
    />
  </div>
</template>
