<script setup lang="ts">
import type { VNode } from 'vue'
import { computed, ref, useTemplateRef, watchEffect } from 'vue'
import IconifyIcon from '../IconifyIcon.vue'
import { useResizeObserver } from '@vueuse/core'
import { ResizeHandle } from '../Resize'
import type PanelSection from './PanelSection.vue'

/**
 * # IMPORTANT
 *
 */

type PanelSectionProps = {
  height?: number
  isCollapsed?: boolean
}

defineProps<{
  title: string
}>()

const slots = defineSlots<{
  default: () => VNode[]
}>()
const children = computed(() =>
  (slots.default?.() ?? []).filter((child) => typeof child.type !== 'symbol'),
)

const headerRef = useTemplateRef('header')
const sectionContainerRef = useTemplateRef('sectionContainer')
const componentsRef =
  useTemplateRef<InstanceType<typeof PanelSection>[]>('components')

/**
 * Limit of Sum of Total heights
 */
const sectionContainerHeight = ref<number>()
useResizeObserver(sectionContainerRef, () => {
  sectionContainerHeight.value = sectionContainerRef.value?.clientHeight
})

const panelSectionsProps = ref<PanelSectionProps[]>(
  Array.from({ length: children.value.length }),
)
watchEffect(() => {
  if (!componentsRef.value) return

  panelSectionsProps.value = componentsRef.value?.map((comp, index) => ({
    height: comp.$el.clientHeight,
    isCollapsed: index === 0 ? false : true,
  }))

  console.log(
    'panelSectionsProps',
    panelSectionsProps.value.map((item) => item.height),
  )
})

function handleToggleCollapsed(index: number) {
  panelSectionsProps.value[index].isCollapsed =
    !panelSectionsProps.value[index].isCollapsed
}
function handleResize(...args: unknown[]) {
  console.log('handleResize', args)
}
function handleResizeEnd(...args: unknown[]) {
  console.log('handleResizeEnd', args)
}
</script>

<template>
  <div class="w-full h-full flex flex-col">
    <div
      ref="header"
      class="flex flex-row items-center gap-2 pl-1 py-1 bg-[#7b7b7bdd]"
    >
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
      ref="sectionContainer"
      :class="`max-h-[calc(100% - ${headerRef?.clientHeight}px)]`"
      class="flex-1 overflow-y-auto overflow-x-hidden"
    >
      <template
        v-for="(child, index) in children"
        :key="index"
      >
        <component
          :is="child"
          ref="components"
          v-bind="panelSectionsProps[index]"
          @toggle-collapsed="handleToggleCollapsed(index)"
        />
        <ResizeHandle
          direction="column"
          position="backward"
          @resize="handleResize"
          @resizeend="handleResizeEnd"
        />
      </template>
    </div>
  </div>
</template>
