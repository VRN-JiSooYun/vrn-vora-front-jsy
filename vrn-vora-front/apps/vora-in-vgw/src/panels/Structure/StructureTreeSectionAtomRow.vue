<script setup lang="ts">
import type { AtomRow } from './StructureListItemMaker'
import { ref, useTemplateRef } from 'vue'
import { autoUpdate, useFloating } from '@floating-ui/vue'
import { onClickOutside } from '@vueuse/core'
import {
  CustomIcon,
  IconButton,
  IconifyIcon,
} from '@vrn-vora-front/components-base'

const props = defineProps<{
  row: AtomRow
}>()

const reference = useTemplateRef('row')
const floating = useTemplateRef('contextmenu')
onClickOutside(floating, () => {
  isFloatingOpened.value = false
})
const { floatingStyles } = useFloating(reference, floating, {
  placement: 'right-start',
  whileElementsMounted: autoUpdate,
})

const isFloatingOpened = ref(false)

function toggleCollapsed() {
  // if (props.row.type === 'entry') {
  //   props.row.entry.toggleCollapsed()
  // }
}
</script>

<template>
  <div
    ref="row"
    class="group/row text-xs px-2 py-[1px] flex items-center justify-between"
  >
    <div class="flex items-center">
      <input
        type="checkbox"
        class="invisible"
      />

      <IconifyIcon
        collection="codicon"
        name="chevron-down"
        class="invisible text-gray-900 ml-[28px]"
      />

      <IconifyIcon
        collection="mdi"
        name="atom"
        class="text-white mx-1"
      />
      <span class="group-hover/row:underline">
        {{ row.label }}
      </span>
    </div>

    <IconButton
      category="mdi"
      name="dots-vertical"
      preset="default"
      class="text-gray-600 invisible group-hover/row:visible"
      @click="isFloatingOpened = !isFloatingOpened"
    />
  </div>

  <div
    v-if="isFloatingOpened"
    ref="contextmenu"
    class="bg-white border border-gray-300 rounded shadow-lg p-1 text-base"
    :style="floatingStyles"
  >
    안뇽하세용
  </div>
</template>
