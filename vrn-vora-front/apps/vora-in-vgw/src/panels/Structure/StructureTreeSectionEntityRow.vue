<script setup lang="ts">
import type { EntityRow } from './StructureListItemMaker'
import { computed, ref, useTemplateRef } from 'vue'
import { autoUpdate, useFloating } from '@floating-ui/vue'
import { onClickOutside } from '@vueuse/core'
import {
  CustomIcon,
  IconButton,
  IconifyIcon,
} from '@vrn-vora-front/components-base'

const props = defineProps<{ row: EntityRow }>()

const reference = useTemplateRef('row')
const floating = useTemplateRef('contextmenu')
onClickOutside(floating, () => {
  isFloatingOpened.value = false
})
const { floatingStyles } = useFloating(reference, floating, {
  placement: 'right-start',
  whileElementsMounted: autoUpdate,
})

const isFloatingOpened = ref(false)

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
function nextVisiblity() {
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
  <div
    ref="row"
    class="group/row text-xs px-2 py-[1px] flex items-center justify-between hover:bg-black/10"
  >
    <div class="flex items-center">
      <input
        type="checkbox"
        :checked="typeof visible === 'boolean' ? visible : undefined"
        :indeterminate="visible === 'indeterminate' ? true : undefined"
        @click="nextVisiblity"
      />

      <IconifyIcon
        collection="codicon"
        :name="row.isCollapsed ? 'chevron-right' : 'chevron-down'"
        class="ml-[10px] text-gray-900 hover:cursor-pointer"
        @click="row.entity.toggleCollapsed()"
      />

      <CustomIcon
        v-if="icon[0] === 'custom'"
        :name="icon[1]"
        class="w-[14px] mx-1"
      />

      <IconifyIcon
        v-else
        :collection="icon[0]"
        :name="icon[1]"
        class="w-[14px] text-white mx-1"
      />

      <span
        class="group-hover/row:underline"
        :title="`Chain: ${row.entity.chains.keys().toArray().sort().join(', ')}`"
      >
        {{ row.entity.component.cell?.obj?.label }}
      </span>
    </div>

    <IconButton
      category="mdi"
      name="dots-vertical"
      preset="default"
      class="text-gray-600 invisible group-hover/row:visible"
      @click="isFloatingOpened = !isFloatingOpened"
    />
  </div>

  <div
    v-if="isFloatingOpened"
    ref="contextmenu"
    class="bg-white border border-gray-300 rounded shadow-lg p-1 text-base"
    :style="floatingStyles"
  >
    안뇽하세용
  </div>
</template>
