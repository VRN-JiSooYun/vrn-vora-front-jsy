<script setup lang="ts">
import type { ChainRow } from './TreeRowMaker'
import { computed } from 'vue'
import { IconifyIcon } from '@vrn-vora-front/components-base'

const props = defineProps<{ row: ChainRow }>()

const visible = computed(() => props.row.chain.visible)
function nextVisibility() {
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
  <div class="flex items-center w-full h-[22px]">
    <input
      type="checkbox"
      :checked="typeof visible === 'boolean' ? visible : undefined"
      :indeterminate="visible === 'indeterminate' ? true : undefined"
      @click.stop="nextVisibility"
    />

    <IconifyIcon
      collection="fluent"
      name="chevron-down-12-filled"
      class="ml-[36px] text-gray-900 hover:cursor-pointer transition-transform duration-500"
      :class="{
        'rotate-0': !row.isCollapsed,
        '-rotate-90': row.isCollapsed,
      }"
      @click.stop="row.chain.toggleCollapsed()"
    />

    <!-- 29px = input 13px + margin 36px + chevronicon 12px  -->
    <div
      class="pl-1 flex items-center w-[calc(100%-61px)] h-full gap-1"
      :class="{
        'bg-blue-500/60': row.chain.selection.state === 'all',
        'bg-blue-500/25': row.chain.selection.state === 'partial',
      }"
    >
      <IconifyIcon
        collection="mdi"
        name="link-variant"
        class="text-white mx-1"
      />
      <span
        class="group-hover/row:underline truncate"
        :title="`Residues ${row.chain.component.data?.atomicResidueCount} | Elements ${row.chain.component.data?.elementCount}`"
      >
        {{ `Chain ${row.chain.chain}` }}
      </span>
    </div>
  </div>
</template>
