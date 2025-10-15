<script setup lang="ts">
import type { ResidueRow } from './TreeRowMaker'
import { CustomIcon } from '@vrn-vora-front/components-base'

defineProps<{ row: ResidueRow }>()
</script>

<template>
  <div class="flex items-center w-full h-[22px]">
    <input
      type="checkbox"
      :checked="row.residue.visible"
      @click.stop="row.residue.toggleVisibility()"
    />

    <!-- 29px = input 13px + margin 68px  -->
    <div
      class="ml-[68px] pl-1 flex items-center w-[calc(100%-81px)] h-full gap-1"
      :class="{
        'bg-blue-500/60': row.residue.selection.state === 'all',
        'bg-blue-500/25': row.residue.selection.state === 'partial',
      }"
    >
      <CustomIcon
        name="residue"
        width="16px"
        class="shrink-0"
      />
      <span
        class="group-hover/row:underline truncate"
        :title="`Elements ${row.residue.component.data?.elementCount}`"
      >
        {{
          `${row.residue.residue.chain}: ${row.residue.residue.labelCompId} ${row.residue.residue.authSeqId}`
        }}
      </span>
    </div>
  </div>
</template>
