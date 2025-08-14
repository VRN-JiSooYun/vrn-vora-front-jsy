<script setup lang="ts">
export type { Upstream }
type Upstream = typeof upstream

import {
  onActivated,
  onMounted,
  provide,
  reactive,
  useTemplateRef,
  watch,
  type Reactive,
} from 'vue'
import IconifyIcon from '../IconifyIcon.vue'
import { useElementSize } from '@vueuse/core'

defineProps<{ title: string }>()

const Magic = {
  baseHeaderHeight: 24, // px
  sectionHeaderHeight: 18, // px
} as const

type Id = string
type UpstreamInput = {
  id: Id
  minBodyHeight: number
  initial: {
    open: boolean
    height?: number
  }
}
type DownstreamProps = {
  index: number
  minBodyHeight: number
  bodyHeight: number
  isOpen: boolean
  isResizable: boolean
  isResizing: boolean
}

let sectionIndex = 0
const downstreamPropMap = new Map<Id, Reactive<DownstreamProps>>()
function beforeSibling(id: Id, predicate: (props: DownstreamProps) => boolean) {
  const index = downstreamPropMap.get(id)!.index
  if (index === 0) return undefined

  return downstreamPropMap
    .values()
    .filter((props) => props.index < index && predicate(props))
    .toArray()
    .sort((a, b) => a.index - b.index)
    .at(-1)
}
function nextSibling(id: Id, predicate: (props: DownstreamProps) => boolean) {
  const index = downstreamPropMap.get(id)!.index
  if (index === downstreamPropMap.size - 1) return undefined

  return downstreamPropMap
    .values()
    .filter((props) => props.index > index && predicate(props))
    .toArray()
    .sort((a, b) => a.index - b.index)
    .at(0)
}

const upstream = {
  register(input: UpstreamInput) {
    const props = reactive({
      index: sectionIndex++,
      minBodyHeight: input.minBodyHeight,
      bodyHeight: input.initial.height ?? 120, // initialize needed
      isOpen: input.initial.open,
      isResizable: false, // initialize needed
      isResizing: false,
    })

    downstreamPropMap.set(input.id, props)
    return props
  },

  open(id: Id) {
    const props = downstreamPropMap.get(id)!
    const isOpenFn = (props: DownstreamProps) => props.isOpen
    const sibling = nextSibling(id, isOpenFn) ?? beforeSibling(id, isOpenFn)

    if (sibling) {
      // GET HEIGHT FROM SIBLING
      if (sibling.bodyHeight > props.bodyHeight) {
        // RESTORE
        sibling.bodyHeight = sibling.bodyHeight - props.bodyHeight
      } else {
        const half = sibling.bodyHeight / 2
        sibling.bodyHeight = half
        props.bodyHeight = half
      }
    } else {
      // FULL HEIGHT (ALL CLOSED)
      props.bodyHeight =
        slotConatinerHeight.value -
        Magic.sectionHeaderHeight * downstreamPropMap.size
    }

    props.isOpen = true
    updateResizable()
  },

  close(id: Id) {
    const props = downstreamPropMap.get(id)!
    const isOpenFn = (props: DownstreamProps) => props.isOpen
    const sibling = nextSibling(id, isOpenFn) ?? beforeSibling(id, isOpenFn)

    if (sibling) {
      // GIVE HEIGHT TO SIBLING
      sibling.bodyHeight += props.bodyHeight
    } else {
      // DROP HEIGHT (BECOME ALL CLOSED)
      // NOTHING
    }

    props.isOpen = false
    updateResizable()
  },
  inResize(id: Id, nextBodyHeight: number) {
    const props = downstreamPropMap.get(id)!

    const sibling = nextSibling(id, (p) => p.isOpen)
    if (sibling) {
      const diff = nextBodyHeight - props.bodyHeight
      if (diff > 0) {
        // BIGGER
        const nextSiblingBodyHeight = sibling.bodyHeight - diff
        if (nextSiblingBodyHeight > sibling.minBodyHeight) {
          sibling.bodyHeight = nextSiblingBodyHeight
          props.bodyHeight = nextBodyHeight
        } else {
          const sum = sibling.bodyHeight + props.bodyHeight
          sibling.bodyHeight = sibling.minBodyHeight
          props.bodyHeight = sum - sibling.minBodyHeight
        }
      } else {
        // SMALLER
        if (nextBodyHeight > props.minBodyHeight) {
          props.bodyHeight = nextBodyHeight
          sibling.bodyHeight = sibling.bodyHeight - diff
        } else {
          const sum = sibling.bodyHeight + props.bodyHeight
          props.bodyHeight = props.minBodyHeight
          sibling.bodyHeight = sum - props.minBodyHeight
        }
      }
    }

    downstreamPropMap.values().forEach((p) => (p.isResizing = true))
  },
  endResize() {
    downstreamPropMap.values().forEach((p) => (p.isResizing = false))
  },
}
provide('PanelBBaseUpstream', upstream)

const { height: panelHeight } = useElementSize(useTemplateRef('panel'))
const { height: slotConatinerHeight } = useElementSize(
  useTemplateRef('slotContainer'),
)

function shrink(remove: number, openeds: Reactive<DownstreamProps>[]) {
  let d = remove

  for (const opened of openeds.toReversed()) {
    if (d <= 0) return
    if (opened.bodyHeight - d >= opened.minBodyHeight) {
      opened.bodyHeight -= d
      d = 0
    } else {
      d -= opened.bodyHeight - opened.minBodyHeight
      opened.bodyHeight = opened.minBodyHeight
    }
  }
}

function updateResizable() {
  downstreamPropMap.forEach((props, id) => {
    props.isResizable = props.isOpen && nextSibling(id, (p) => p.isOpen) != null
  })
}

function initializeSections() {
  updateResizable()
  downstreamPropMap.forEach((p) => (p.isResizing = true))

  const openeds = downstreamPropMap
    .values()
    .filter((props) => props.isOpen)
    .toArray()
    .sort((a, b) => a.index - b.index)

  if (openeds.length === 0) {
    // NO OPENED SECTIONS
    return
  }

  const totalUsedHeight =
    downstreamPropMap.size * Magic.sectionHeaderHeight +
    openeds.reduce((acc, props) => acc + props.bodyHeight, 0)

  if (slotConatinerHeight.value === 0) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        initializeSections()
      })
    })
    return
  }

  const panelContentHeight = panelHeight.value - Magic.baseHeaderHeight

  if (panelContentHeight > totalUsedHeight) {
    // NEED TO EXPAND LAST OPENED SECTION
    openeds.at(-1)!.bodyHeight += panelContentHeight - totalUsedHeight
  } else {
    // NEED TO SHRINK SECTIONS
    const diff = totalUsedHeight - panelContentHeight
    shrink(diff, openeds)
  }

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      downstreamPropMap.forEach((p) => (p.isResizing = false))
    })
  })
}

onMounted(initializeSections)
onActivated(initializeSections)

onMounted(function resizeAllSections() {
  watch(panelHeight, function whenPanelSizeChanged(n, o) {
    const newHeight = Math.ceil(n)
    const oldHeight = Math.ceil(o)

    if (newHeight === 0 || oldHeight === 0) {
      // FOLD
      // DO NOTHING
      return
    } else {
      downstreamPropMap.forEach((p) => (p.isResizing = true))

      const diff = newHeight - oldHeight

      const openeds = downstreamPropMap
        .values()
        .filter((p) => p.isOpen)
        .toArray()
        .sort((a, b) => a.index - b.index)

      if (diff > 0) {
        // screen bigger
        const lastOpened = openeds.at(-1)
        if (lastOpened) lastOpened.bodyHeight += diff
      } else {
        // screen smaller
        shrink(Math.abs(diff), openeds)
      }

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          downstreamPropMap.forEach((p) => (p.isResizing = false))
        })
      })
    }
  })
})
</script>

<template>
  <div
    ref="panel"
    class="w-full h-full flex flex-col"
  >
    <!-- PANEL BASE HEADER -->
    <!-- height: 24px -->
    <div class="flex flex-row items-center gap-2 pl-1 py-1 bg-[#7b7b7bdd]">
      <IconifyIcon
        class="inline"
        collection="codicon"
        name="blank"
      />
      <span class="font-light text-xs text-white uppercase">
        {{ title }}
      </span>
    </div>

    <!-- PANEL SECTIONS  -->
    <div
      ref="slotContainer"
      class="flex-1"
    >
      <slot />
    </div>
  </div>
</template>
