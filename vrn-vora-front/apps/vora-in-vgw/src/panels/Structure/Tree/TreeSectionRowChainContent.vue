<script setup lang="ts">
import type { ChainRow } from './TreeRowMaker'
import { computed } from 'vue'
import { IconifyIcon } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../../../voramolstar/store'

const props = defineProps<{ row: ChainRow }>()
const vm$ = useVoraMolstar()

const visible = computed(() => props.row.chain.visible)
async function nextVisibility() {
  const nextVisible = !(visible.value === true || visible.value === 'indeterminate')
  await vm$.withSessionHistory(
    `트리 체인 ${nextVisible ? '표시' : '숨김'}`,
    async () => {
      await props.row.chain.model.setTreeChainVisibility(
        props.row.chain.chain,
        nextVisible,
      )
    },
    {
      modelRefs: [props.row.chain.model.model.ref],
      detail: `${props.row.chain.model.label} / chain ${props.row.chain.chain}`,
    },
  )
}

function handleVisibilityClick() {
  switch (visible.value) {
    case 'indeterminate':
    case true:
      void nextVisibility()
      break

    default:
      void nextVisibility()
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
      @click.stop="handleVisibilityClick"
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
