<script setup lang="ts">
import type { EntryRow } from './StructureListItemMaker'
import { computed, ref, useTemplateRef } from 'vue'
import { autoUpdate, useFloating } from '@floating-ui/vue'
import { onClickOutside } from '@vueuse/core'
import { IconButton, IconifyIcon } from '@vrn-vora-front/components-base'

const props = defineProps<{ row: EntryRow }>()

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

const visible = computed(() => props.row.entry.structureVisible)
function nextVisiblity() {
  switch (visible.value) {
    case 'indeterminate':
    case true:
      props.row.entry.setSubtreeVisibility(false)
      break

    default:
      props.row.entry.setSubtreeVisibility(true)
      break
  }
}
</script>

<template>
  <div
    ref="row"
    class="group/row text-xs px-2 py-[1px] flex items-center justify-between hover:bg-black/10"
  >
    <div class="flex items-center">
      <input
        type="checkbox"
        :checked="typeof visible === 'boolean' ? visible : undefined"
        :indeterminate="visible === 'indeterminate' ? true : undefined"
        @click="nextVisiblity"
      />

      <IconifyIcon
        collection="codicon"
        :name="row.isCollapsed ? 'chevron-right' : 'chevron-down'"
        class="ml-[4px] text-gray-900 hover:cursor-pointer"
        @click="row.entry.toggleCollapsed()"
      />

      <IconifyIcon
        collection="bi"
        name="box"
        class="text-white mx-1"
      />
      <span class="group-hover/row:underline">
        {{ row.entry.data.obj!.label }}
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
