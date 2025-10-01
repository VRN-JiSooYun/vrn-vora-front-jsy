<script setup lang="ts">
import type { ResidueRow } from './StructureTreeItemMaker'
import { CustomIcon, IconifyIcon } from '@vrn-vora-front/components-base'

defineProps<{ row: ResidueRow }>()
</script>

<template>
  <div class="flex items-center w-full h-[22px]">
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

    <div
      class="pl-1 flex items-center w-full h-full gap-1"
      :class="{
        'bg-blue-500/60': row.residue.selection.state === 'all',
        'bg-blue-500/25': row.residue.selection.state === 'partial',
      }"
    >
      <CustomIcon
        name="residue"
        width="16px"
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
  </div>
</template>
