<script setup lang="ts">
import { onClickOutside, whenever } from '@vueuse/core'
import { useContextMenuStore } from '../stores/contextmenu'
import { toRef, useTemplateRef } from 'vue'
import {
  autoUpdate,
  useFloating,
  type ReferenceElement,
} from '@floating-ui/vue'

const props = defineProps<{
  reference: ReferenceElement | null | undefined
  closeFn: () => void
}>()

const cm$ = useContextMenuStore()
const isCurrentId = cm$.useIsCurrentId(cm$.requestId())

const reference = toRef(props, 'reference')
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
