<script setup lang="ts">
import { inject, useId } from 'vue'
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import IconifyIcon from '../IconifyIcon.vue'
import ResizeHandle from '../Resize/ResizeHandle.vue'
import type { Upstream } from './PanelBase.vue'

const propsFromCode = defineProps<{
  title: string
  titleBadge?: string | number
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
    <!-- height: 18px -->
    <div
      class="flex flex-row items-center justify-between pl-1 pr-2 py-px bg-[#7b7b7bdd] cursor-pointer text-xs text-white/80 focus:outline-1 focus:outline-gray-300 focus:-outline-offset-1"
      tabindex="0"
      @click="props.isOpen ? upstream.close(id) : upstream.open(id)"
    >
      <div class="flex flex-row items-center gap-2">
        <IconifyIcon
          collection="fluent"
          class="text-white transition-transform duration-500"
          name="chevron-down-12-filled"
          :class="{
            'rotate-0': props.isOpen,
            '-rotate-90': !props.isOpen,
          }"
        />
        <span class="uppercase font-semibold">
          {{ title }}
        </span>
        <span
          v-if="
            typeof titleBadge === 'string' || typeof titleBadge === 'number'
          "
          class="bg-white/40 text-[10px] text-white font-bold rounded-2xl px-1"
        >
          {{ titleBadge }}
        </span>
      </div>

      <div @click.stop>
        <slot name="buttons" />
      </div>
    </div>

    <!-- SECTION BODY -->
    <!-- <SimpleBar
      class="overflow-auto overflow-x-clip transition-all duration-200 ease-in-out"
      :autoHide="false"
      :class="{
        'transition-none': props.isResizing,
      }"
      :style="{ height: props.isOpen ? `${props.bodyHeight}px` : '0px' }"
    >
      <slot />
    </SimpleBar> -->
    <!-- SECTION BODY -->
    <OverlayScrollbarsComponent
      :defer="true"
      :options="{
        scrollbars: {
          autoHide: 'never',
        },
      }"
      class="overflow-auto overflow-x-clip transition-all duration-200 ease-in-out"
      :class="{
        'transition-none': props.isResizing,
      }"
      :style="{ height: props.isOpen ? `${props.bodyHeight}px` : '0px' }"
    >
      <slot />
    </OverlayScrollbarsComponent>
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
