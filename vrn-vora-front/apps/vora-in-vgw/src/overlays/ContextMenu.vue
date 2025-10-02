<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import { onClickOutside, whenever } from '@vueuse/core'
import { useContextMenuStore } from '../stores/contextmenu'
import {
  autoUpdate,
  useFloating,
  type ReferenceElement,
} from '@floating-ui/vue'

const props = defineProps<{
  reference:
    | ReferenceElement
    | { clientX: number; clientY: number }
    | null
    | undefined
  closeFn: () => void
}>()

const cm$ = useContextMenuStore()
const isCurrentId = cm$.useIsCurrentId(cm$.requestId())

const reference = computed(() => {
  if (props.reference == null) return null
  if ('getBoundingClientRect' in props.reference) return props.reference

  const { clientX, clientY } = props.reference
  return {
    getBoundingClientRect() {
      return {
        width: 0,
        height: 0,
        x: clientX,
        y: clientY,
        left: clientX,
        right: clientX,
        top: clientY,
        bottom: clientY,
      }
    },
  }
})
const floating = useTemplateRef('floating')
const { floatingStyles } = useFloating(reference, floating, {
  placement: 'right-start',
  whileElementsMounted: autoUpdate,
  strategy: 'fixed',
})

whenever(() => !isCurrentId.value, props.closeFn)
onClickOutside(floating, props.closeFn)
</script>

<template>
  <Teleport
    v-if="isCurrentId"
    to="#vora-contextmenu-area"
  >
    <div
      ref="floating"
      class="pointer-events-auto"
      :style="floatingStyles"
      v-bind="$attrs"
    >
      <slot />
    </div>
  </Teleport>
</template>
