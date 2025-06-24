<script setup lang="ts">
import {
  computed,
  onMounted,
  ref,
  useTemplateRef,
  watch,
  type VNode,
} from 'vue'
import IconifyIcon from '../IconifyIcon.vue'
import type { SectionPropsFromBase } from './PanelSection.vue'
import { useElementSize } from '@vueuse/core'
import { ResizeHandle } from '../Resize'

const props = defineProps<{
  title: string
  sectionProps?: ({ open: true; initialHeight?: number } | {})[]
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
const sectionOptions = ref<
  (SectionPropsFromBase & { initialHeight?: number; sensoredHeight?: number })[]
>(props.sectionProps ?? [])

const { height: sectionsContainerHeight } = useElementSize(
  sectionsContainerRef,
  undefined,
  { box: 'border-box' },
)
const remainedHeight = computed(() => {
  const total =
    sectionsContainerHeight.value === 0
      ? (sectionsContainerRef.value?.offsetHeight ?? 0)
      : sectionsContainerHeight.value
  return (
    total -
    sectionOptions.value.reduce(
      (acc, option) => acc + (option.sensoredHeight ?? 0),
      0,
    )
  )
})

onMounted(() => {
  watch(sectionsContainerHeight, (newHeight, oldHeight) => {
    //#region FOLD
    if (newHeight === 0 && oldHeight > 0) {
      // fold: DO NOTHING
      return
    }
    //#endregion

    //#region UNFOLD
    if (oldHeight === 0) {
      if (remainedHeight.value > 0) {
        // panel unfolded and container height is bigger than before
        const lastOpened = sectionOptions.value.findLast((opt) => opt.open)
        if (lastOpened) lastOpened.contentHeight! += remainedHeight.value
      } else if (remainedHeight.value === 0) {
        // perfectly fit: DO NOTHING
      } else if (remainedHeight.value < 0) {
        // panel unfolded and container height is smaller than before
        const openeds = sectionOptions.value.filter((opt) => opt.open)
        const totalOpenHeight = openeds.reduce(
          (acc, opt) => acc + (opt.contentHeight ?? 0),
          0,
        )

        const nextHeight =
          (totalOpenHeight + remainedHeight.value) / openeds.length
        for (const opt of openeds) {
          opt.contentHeight = nextHeight
        }
      }
      return
    }
    //#endregion

    //#region RESIZE ON UNFOLDED
    if (newHeight > oldHeight) {
      // container height bigger, so we need to adjust section heights
      const diff = newHeight - oldHeight

      const lastOpened = sectionOptions.value.findLast((opt) => opt.open)
      if (lastOpened) lastOpened.contentHeight! += diff
      return
    }
    if (newHeight < oldHeight!) {
      // container height smaller, so we need to adjust section heights
      const diff = oldHeight - newHeight
      const opens = sectionOptions.value.filter((opt) => opt.open)
      const totalOpenHeight = opens.reduce(
        (acc, opt) => acc + (opt.contentHeight ?? 0),
        0,
      )
      const nextHeight = (totalOpenHeight - diff) / opens.length
      opens.forEach((opt) => {
        opt.contentHeight = nextHeight
      })
      return
    }
    //#endregion
  })
})

function fillPropsIfNotExists(index: number) {
  if (sectionOptions.value[index] == null) sectionOptions.value[index] = {}
}

function handleToggleOpen(index: number) {
  fillPropsIfNotExists(index)

  const nextOpen = !sectionOptions.value[index].open
  const currentOpenCount = sectionOptions.value.filter((o) => o.open).length

  ;(nextOpen ? openSection : closeSection)(index, currentOpenCount)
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
    sectionOptions.value[index]?.open &&
    sectionOptions.value.filter((opt) => opt.open).length > 1 &&
    index !== sectionOptions.value.findLastIndex((opt) => opt.open)
  )
}

const sectionResizeContext = {
  init: false,

  option: null as SectionPropsFromBase | null,
  optionStartContentHeight: NaN as number,

  heightNeighbor: null as SectionPropsFromBase | null,
  heightNeighborStartContentHeight: NaN as number,

  requestAnimationFrameId: NaN as number,
}
function handleResize(index: number, diff: number) {
  const ctx = sectionResizeContext
  if (ctx.init !== true) {
    ctx.init = true
    ctx.option = sectionOptions.value[index]
    ctx.optionStartContentHeight = ctx.option.contentHeight!
    ctx.heightNeighbor =
      sectionOptions.value[
        findHeightNeighborIndex(
          index,
          sectionOptions.value.filter((opt) => opt.open).length,
        )
      ]
    ctx.heightNeighborStartContentHeight = ctx.heightNeighbor.contentHeight!

    ctx.option.resizing = true
    ctx.heightNeighbor.resizing = true
  }

  const option = ctx.option!
  const heightNeighbor = ctx.heightNeighbor!

  const nextOptionContentHeight = ctx.optionStartContentHeight - diff
  const nextHeightNeighborContentHeight =
    ctx.heightNeighborStartContentHeight + diff
  if (nextOptionContentHeight < 20 || nextHeightNeighborContentHeight < 20)
    return

  cancelAnimationFrame(ctx.requestAnimationFrameId)
  ctx.requestAnimationFrameId = requestAnimationFrame(() => {
    option.contentHeight = nextOptionContentHeight
    heightNeighbor.contentHeight = nextHeightNeighborContentHeight
  })
}
function handleResizeEnd() {
  sectionResizeContext.option!.resizing = undefined
  sectionResizeContext.heightNeighbor!.resizing = undefined

  sectionResizeContext.init = false
  sectionResizeContext.option = null
  sectionResizeContext.optionStartContentHeight = NaN
  sectionResizeContext.heightNeighbor = null
  sectionResizeContext.heightNeighborStartContentHeight = NaN
  sectionResizeContext.requestAnimationFrameId = NaN
}

onMounted(() => {
  // TODO: handle initial heights
})
</script>

<template>
  <div class="w-full h-full flex flex-col">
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
          :resizing="sectionOptions[index]?.resizing ?? false"
          @toggle-open="handleToggleOpen(index)"
          @height-changed="handleHeightChanged(index, $event)"
        />

        <ResizeHandle
          v-if="needResizeHandle(index)"
          direction="column"
          position="backward"
          @resize="handleResize(index, $event)"
          @resizeend="handleResizeEnd"
        />
      </template>
    </div>
  </div>
</template>
