<script setup lang="ts">
import type { ResidueRow } from './TreeRowMaker'
import { computed } from 'vue'
import { CustomIcon } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../../../voramolstar/store'

const props = defineProps<{ row: ResidueRow }>()
const vm$ = useVoraMolstar()

const visible = computed(() => props.row.residue.visible)

async function nextVisibility() {
  const nextVisible = !visible.value
  await vm$.withSessionHistory(
    `트리 residue ${nextVisible ? '표시' : '숨김'}`,
    async () => {
      await props.row.residue.model.setTreeResidueVisibility(
        props.row.residue.residue,
        nextVisible,
      )
    },
    {
      modelRefs: [props.row.residue.model.model.ref],
      detail: `${props.row.residue.model.label} / ${props.row.residue.residue.chain}:${props.row.residue.residue.labelCompId} ${props.row.residue.residue.authSeqId}`,
    },
  )
}
</script>

<template>
  <div class="flex items-center w-full h-[22px]">
    <input
      type="checkbox"
      :checked="visible"
      @click.stop="void nextVisibility()"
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
