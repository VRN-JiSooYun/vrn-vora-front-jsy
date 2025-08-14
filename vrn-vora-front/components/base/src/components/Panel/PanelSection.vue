<script setup lang="ts">
import { inject, useId } from 'vue'
import IconifyIcon from '../IconifyIcon.vue'
import ResizeHandle from '../Resize/ResizeHandle.vue'
import type { Upstream } from './PanelBase.vue'

const propsFromCode = defineProps<{
  title: string
  minHeight?: number
  initial?: {
    open?: boolean
    height?: number
  }
}>()
const id = useId()

const upstream = inject<Upstream>('PanelBBaseUpstream')!
const upstreamInput = {
  id,
  minBodyHeight: propsFromCode.minHeight ?? 30, // default minimum height
  initial: {
    open: propsFromCode.initial?.open ?? true,
    height: propsFromCode.initial?.height,
  },
}
const props = upstream.register(upstreamInput)

let startBodyHeight = NaN
function handleResize(diff: number) {
  if (isNaN(startBodyHeight)) startBodyHeight = props.bodyHeight

  // diff = UP => + , DOWN => -
  const nextBodyHeight = startBodyHeight - diff
  upstream.inResize(id, nextBodyHeight)
}
function handleResizeEnd() {
  upstream.endResize()
  startBodyHeight = NaN
}
</script>

<template>
  <div>
    <!-- SECTION HEADER -->
    <!-- height: 16px -->
    <div
      class="flex flex-row items-center gap-2 pl-1 py-[1px] focus:outline-1 bg-[#7b7b7bdd] cursor-pointer"
      @click="props.isOpen ? upstream.close(id) : upstream.open(id)"
    >
      <IconifyIcon
        collection="codicon"
        class="text-white"
        :name="props.isOpen ? 'chevron-down' : 'chevron-right'"
      />
      <span class="uppercase text-xs font-semibold text-white/80">
        {{ title }}
      </span>
    </div>

    <!-- SECTION BODY -->
    <div
      class="overflow-auto transition-all duration-200 ease-in-out [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-gray-500/10 [&::-webkit-scrollbar-thumb]:bg-gray-500/55 [&:hover::-webkit-scrollbar]:w-3 [&:hover::-webkit-scrollbar-track]:bg-gray-500/30 [&:hover::-webkit-scrollbar-thumb]:bg-gray-500/70"
      :class="{
        'transition-none': props.isResizing,
      }"
      :style="{ height: props.isOpen ? `${props.bodyHeight}px` : '0px' }"
    >
      <slot />
    </div>
  </div>

  <!-- resize -->
  <ResizeHandle
    v-if="props.isResizable"
    direction="column"
    position="backward"
    @resize="handleResize"
    @resizeend="handleResizeEnd"
  />
</template>
