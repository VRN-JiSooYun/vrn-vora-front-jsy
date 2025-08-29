<script setup lang="ts">
import type { ResidueRow } from './StructureListItemMaker'
import { CustomIcon, IconifyIcon } from '@vrn-vora-front/components-base'

defineProps<{ row: ResidueRow }>()
</script>

<template>
  <div class="flex items-center">
    <input
      type="checkbox"
      :checked="row.residue.visible"
      @click.stop="row.residue.toggleVisiblity()"
    />

    <IconifyIcon
      collection="codicon"
      :name="row.isCollapsed ? 'chevron-right' : 'chevron-down'"
      class="ml-[52px] text-gray-900 hover:cursor-pointer"
      @click.stop="row.residue.toggleCollapsed()"
    />
    <CustomIcon
      name="residue"
      width="16px"
      class="mx-1"
    />
    <span
      class="group-hover/row:underline"
      :title="`Elements ${row.residue.component.data?.elementCount}`"
    >
      {{
        `${row.residue.residue.chain}: ${row.residue.residue.labelCompId} ${row.residue.residue.authSeqId}`
      }}
    </span>
  </div>
</template>
