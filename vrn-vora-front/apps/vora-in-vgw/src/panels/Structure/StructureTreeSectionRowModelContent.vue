<script setup lang="ts">
import type { ModelRow } from './StructureTreeItemMaker'
import { computed } from 'vue'
import { IconifyIcon } from '@vrn-vora-front/components-base'

const props = defineProps<{ row: ModelRow }>()

const visible = computed(() => props.row.model.structureVisible)
function nextVisiblity() {
  switch (visible.value) {
    case 'indeterminate':
    case true:
      props.row.model.setSubtreeVisibility(false)
      break

    default:
      props.row.model.setSubtreeVisibility(true)
      break
  }
}
</script>

<template>
  <div class="flex items-center w-full h-[22px]">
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
      @click.stop="row.model.toggleCollapsed()"
    />

    <div
      class="pl-1 flex items-center w-full h-full gap-1"
      :class="{
        'bg-blue-500/60': row.model.selection.state === 'all',
        'bg-blue-500/25': row.model.selection.state === 'partial',
      }"
    >
      <IconifyIcon
        collection="bi"
        name="box"
        class="text-white"
      />

      <span class="group-hover/row:underline font-bold">
        {{ row.model.model.obj?.label }}
      </span>
    </div>
  </div>
</template>
