<script setup lang="ts">
import type { ResidueRow } from './StructureListItemMaker'
import { ref, useTemplateRef } from 'vue'
import { autoUpdate, useFloating } from '@floating-ui/vue'
import { onClickOutside } from '@vueuse/core'
import {
  CustomIcon,
  IconButton,
  IconifyIcon,
} from '@vrn-vora-front/components-base'

defineProps<{ row: ResidueRow }>()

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
</script>

<template>
  <div
    ref="row"
    class="group/row text-xs px-2 py-[1px] flex items-center justify-between hover:bg-black/10"
  >
    <div class="flex items-center">
      <input
        type="checkbox"
        :checked="row.residue.visible"
        @click="row.residue.toggleVisiblity()"
      />

      <IconifyIcon
        collection="codicon"
        :name="row.isCollapsed ? 'chevron-right' : 'chevron-down'"
        class="ml-[22px] text-gray-900 hover:cursor-pointer"
        @click="row.residue.toggleCollapsed()"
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
