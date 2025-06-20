<script setup lang="ts">
import { computed, ref, useTemplateRef, type VNode } from 'vue'
import IconifyIcon from '../IconifyIcon.vue'
import type { SectionPropsFromBase } from './WSection.vue'
import { useElementSize } from '@vueuse/core'
import { ResizeHandle } from '../Resize'

defineProps<{
  title: string
}>()

const slots = defineSlots<{
  default: () => VNode[]
}>()
const children = computed(() => {
  const vnodes = slots.default?.() ?? []
  const sections = vnodes.filter((child) => typeof child.type !== 'symbol')
  return sections
})

const sectionsContainerRef = useTemplateRef('sectionsContainer')
type SectionHiddenDetails = {
  sensoredHeight?: number
}
const sectionOptions = ref<(SectionPropsFromBase & SectionHiddenDetails)[]>([])

const { height: sectionsContainerHeight } = useElementSize(
  sectionsContainerRef,
  undefined,
  { box: 'border-box' },
)
const remainedHeight = computed(() => {
  const usedHeight = sectionOptions.value.reduce((acc, option) => {
    return acc + (option.sensoredHeight ?? 0) // assuming each section has a default height of 30px
  }, 0)

  return sectionsContainerHeight.value - usedHeight
})

function fillPropsIfNotExists(index: number) {
  if (sectionOptions.value[index] == null) sectionOptions.value[index] = {}
}

function handleToggleOpen(index: number) {
  fillPropsIfNotExists(index)

  const nextOpen = !sectionOptions.value[index].open
  const currentOpenCount = sectionOptions.value.filter(
    (option) => option.open,
  ).length
  // const position = (() => {
  //   if (index === 0) return 'first';
  //   if (index === children.value.length - 1) return 'last';
  //   return 'inside';
  // })()

  if (nextOpen) {
    openSection(index, currentOpenCount)
  } else {
    closeSection(index, currentOpenCount)
  }
}

function openSection(index: number, currentOpenCount: number) {
  const option = sectionOptions.value[index]

  if (currentOpenCount === 0) {
    option.contentHeight = remainedHeight.value
  } else {
    const heightNeighborIndex = findHeightNeighborIndex(index, currentOpenCount)
    const heightNeighbor = sectionOptions.value[heightNeighborIndex]

    const wannabeHeight =
      option.contentHeight == null || option.contentHeight === 0
        ? heightNeighbor.contentHeight! / 2
        : option.contentHeight

    if (heightNeighbor.contentHeight! > wannabeHeight) {
      heightNeighbor.contentHeight =
        heightNeighbor.contentHeight! - wannabeHeight
      option.contentHeight = wannabeHeight
    } else {
      const nextWannabeHeight = heightNeighbor.contentHeight! / 2
      heightNeighbor.contentHeight = nextWannabeHeight
      option.contentHeight = nextWannabeHeight
    }
  }

  option.open = true
}

/**
 * reserve contentHeight for next open
 */
function closeSection(index: number, currentOpenCount: number) {
  const option = sectionOptions.value[index]

  if (currentOpenCount !== 1) {
    const heightNeighborIndex = findHeightNeighborIndex(index, currentOpenCount)
    const heightNeighbor = sectionOptions.value[heightNeighborIndex]
    heightNeighbor.contentHeight =
      (heightNeighbor.contentHeight ?? 0) + (option.contentHeight ?? 0)
  }

  sectionOptions.value[index].open = false
}

function findHeightNeighborIndex(index: number, currentOpenCount: number) {
  if (currentOpenCount === 0) return -1
  if (currentOpenCount === 1)
    return sectionOptions.value.findIndex((opt) => opt.open)

  const idxBigger = sectionOptions.value.findIndex(
    (opt, i) => opt.open && i > index,
  )
  if (idxBigger !== -1) return idxBigger
  const idxSmaller = sectionOptions.value.findIndex(
    (opt, i) => opt.open && i < index,
  )
  return idxSmaller
}

function handleHeightChanged(index: number, height: number) {
  fillPropsIfNotExists(index)
  sectionOptions.value[index].sensoredHeight = height
}

function needResizeHandle(index: number) {
  return (
    sectionOptions.value[index]?.open && index !== children.value.length - 1
  )
}
</script>

<template>
  <div class="bg-cyan-400 w-full h-full flex flex-col">
    <div class="flex flex-row items-center gap-2 pl-1 py-1 bg-[#7b7b7bdd]">
      <IconifyIcon
        class="inline"
        collection="codicon"
        name="blank"
      />
      <span class="font-light text-xs text-white uppercase">
        {{ $props.title }}
      </span>
    </div>
    <div
      ref="sectionsContainer"
      class="flex-1 overflow-auto"
    >
      <template
        v-for="(child, index) in children"
        :key="index"
      >
        <component
          :is="child"
          ref="components"
          :open="sectionOptions[index]?.open ?? false"
          :contentHeight="sectionOptions[index]?.contentHeight ?? 0"
          @toggle-open="handleToggleOpen(index)"
          @height-changed="handleHeightChanged(index, $event)"
        />

        <ResizeHandle
          v-if="needResizeHandle(index)"
          direction="column"
          position="backward"
        />
      </template>
    </div>
  </div>
</template>
