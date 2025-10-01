<script setup lang="ts">
import type { AtomRow } from './StructureTreeItemMaker'
import { IconifyIcon } from '@vrn-vora-front/components-base'

defineProps<{
  row: AtomRow
}>()
</script>

<template>
  <div class="flex items-center w-full h-[22px]">
    <input
      type="checkbox"
      class="invisible"
    />

    <IconifyIcon
      collection="codicon"
      name="chevron-down"
      class="ml-[68px] invisible text-gray-900"
    />

    <div
      class="pl-1 flex items-center w-full h-full gap-1"
      :class="{
        'bg-blue-500/60': row.residue.selection.elements.has(row.eIdx),
      }"
    >
      <IconifyIcon
        collection="mdi"
        name="atom"
        class="text-white"
      />
      <span class="group-hover/row:underline">
        {{ row.label }}
      </span>
    </div>
  </div>
</template>
