<script setup lang="ts">
import type { ChainRow } from './StructureListItemMaker'
import { computed } from 'vue'
import { IconifyIcon } from '@vrn-vora-front/components-base'

const props = defineProps<{ row: ChainRow }>()

const visible = computed(() => props.row.chain.visible)
function nextVisiblity() {
  switch (visible.value) {
    case 'indeterminate':
    case true:
      props.row.chain.setSubtreeVisibility(false)
      break

    default:
      props.row.chain.setSubtreeVisibility(true)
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
      class="ml-[36px] text-gray-900 hover:cursor-pointer"
      @click.stop="row.chain.toggleCollapsed()"
    />
    <IconifyIcon
      collection="mdi"
      name="link-variant"
      class="text-white mx-1"
    />
    <span
      class="group-hover/row:underline"
      :title="`Residues ${row.chain.component.data?.atomicResidueCount} | Elements ${row.chain.component.data?.elementCount}`"
    >
      {{ `Chain ${row.chain.chain}` }}
    </span>
  </div>
</template>
