<script setup lang="ts">
import { onMounted, useTemplateRef, watchEffect } from 'vue'
import IconifyIcon from '../IconifyIcon.vue'
import { useElementSize } from '@vueuse/core'

export type SectionPropsFromBase = {
  open?: boolean
  contentHeight?: number
  resizing?: boolean
}

defineProps<{ title: string } & SectionPropsFromBase>()

const emit = defineEmits<{
  toggleOpen: []
  resize: [diff: number]
  resizeend: []
  heightChanged: [height: number]
}>()
const containerRef = useTemplateRef('container')
const { height: containerHeight } = useElementSize(containerRef, undefined, {
  box: 'border-box',
})
watchEffect(() => {
  emit('heightChanged', containerHeight.value)
})
onMounted(() => {
  emit('heightChanged', containerRef.value!.offsetHeight)
})

const { height: headerHeight } = useElementSize(
  useTemplateRef('header'),
  undefined,
  { box: 'border-box' },
)
</script>

<template>
  <div
    ref="container"
    :style="{ minHeight: `${headerHeight}px` }"
  >
    <div
      ref="header"
      class="flex flex-row items-center gap-2 pl-1 py-[1px] focus:outline-1 bg-[#7b7b7bdd] cursor-pointer"
      @click="$emit('toggleOpen')"
    >
      <IconifyIcon
        collection="codicon"
        class="text-white"
        :name="$props.open ? 'chevron-down' : 'chevron-right'"
      />
      <span class="uppercase text-xs font-semibold text-white/80">
        {{ $props.title }}
      </span>
    </div>

    <div
      class="overflow-auto transition-all duration-200 ease-in-out [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-gray-500/10 [&::-webkit-scrollbar-thumb]:bg-gray-500/55 [&:hover::-webkit-scrollbar]:w-3 [&:hover::-webkit-scrollbar-track]:bg-gray-500/30 [&:hover::-webkit-scrollbar-thumb]:bg-gray-500/70"
      :class="{
        'transition-none': $props.resizing,
      }"
      :style="{
        height: $props.open ? `${$props.contentHeight}px` : '0px',
      }"
    >
      <slot />
    </div>
  </div>
</template>
