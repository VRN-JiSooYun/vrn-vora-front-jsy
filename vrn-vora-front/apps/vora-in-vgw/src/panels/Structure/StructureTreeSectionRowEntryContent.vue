<script setup lang="ts">
import type { EntryRow } from './StructureListItemMaker'
import { computed } from 'vue'
import { IconifyIcon } from '@vrn-vora-front/components-base'

const props = defineProps<{ row: EntryRow }>()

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
  <div class="flex items-center">
    <input
      type="checkbox"
      :checked="typeof visible === 'boolean' ? visible : undefined"
      :indeterminate="visible === 'indeterminate' ? true : undefined"
      @click.stop="nextVisiblity"
    />

    <IconifyIcon
      collection="codicon"
      :name="row.isCollapsed ? 'chevron-right' : 'chevron-down'"
      class="ml-[4px] text-gray-900 hover:cursor-pointer"
      @click.stop="row.entry.toggleCollapsed()"
    />

    <IconifyIcon
      collection="bi"
      name="box"
      class="text-white mx-1"
    />
    <span class="group-hover/row:underline font-bold">
      {{ row.entry.data.obj!.label }}
    </span>
  </div>
</template>
