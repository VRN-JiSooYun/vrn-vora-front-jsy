<script setup lang="ts">
import type { EntityRow } from './TreeRowMaker'
import { computed } from 'vue'
import { CustomIcon, IconifyIcon } from '@vrn-vora-front/components-base'

const props = defineProps<{ row: EntityRow }>()

const icon = computed(() => {
  switch (props.row.entity.type) {
    case 'protein':
      return ['custom', 'protein'] as const
    case 'nucleic':
      return ['mdi', 'dna'] as const
    case 'ligand':
      return ['custom', 'ligand'] as const
    case 'lipid':
      return ['mdi', 'gradient-vertical'] as const
    case 'ion':
      return ['mdi', 'atom-variant'] as const
    case 'water':
    default:
      return ['bi', 'droplet-fill'] as const
  }
})

const visible = computed(() => props.row.entity.visible)
function nextVisibility() {
  switch (visible.value) {
    case 'indeterminate':
    case true:
      props.row.entity.setSubtreeVisibility(false)
      break

    default:
      props.row.entity.setSubtreeVisibility(true)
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
      class="ml-[20px] text-gray-900 hover:cursor-pointer transition-transform duration-500"
      :class="{
        'rotate-0': !row.isCollapsed,
        '-rotate-90': row.isCollapsed,
      }"
      @click.stop="row.entity.toggleCollapsed()"
    />

    <!-- 29px = input 13px + margin 20px + chevronicon 12px  -->
    <div
      class="pl-1 flex items-center w-[calc(100%-45px)] h-full gap-1"
      :class="{
        'bg-blue-500/60': row.entity.selection.state === 'all',
        'bg-blue-500/25': row.entity.selection.state === 'partial',
      }"
    >
      <CustomIcon
        v-if="icon[0] === 'custom'"
        :name="icon[1]"
        class="w-[14px]"
      />

      <IconifyIcon
        v-else
        :collection="icon[0]"
        :name="icon[1]"
        class="w-[14px] text-white"
      />

      <span
        class="group-hover/row:underline font-bold truncate"
        :title="`Chain: ${row.entity.chains.keys().toArray().sort().join(', ')}`"
      >
        {{ row.entity.component.cell?.obj?.label }}
      </span>
    </div>
  </div>
</template>
