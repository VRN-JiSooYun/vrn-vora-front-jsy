<script setup lang="ts">
import type { AtomRow } from './StructureListItemMaker'
import { IconifyIcon } from '@vrn-vora-front/components-base'

defineProps<{
  row: AtomRow
}>()
</script>

<template>
  <div class="flex items-center">
    <input
      type="checkbox"
      class="invisible"
    />

    <IconifyIcon
      collection="codicon"
      name="chevron-down"
      class="ml-[68px] invisible text-gray-900"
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
</template>
