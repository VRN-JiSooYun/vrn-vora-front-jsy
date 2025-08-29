<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import { onClickOutside } from '@vueuse/core'
import { autoUpdate, useFloating } from '@floating-ui/vue'
import { IconButton } from '@vrn-vora-front/components-base'

import type { Row } from './StructureListItemMaker'
import EntryContent from './StructureTreeSectionRowEntryContent.vue'
import EntityContent from './StructureTreeSectionRowEntityContent.vue'
import ChainContent from './StructureTreeSectionRowChainContent.vue'
import ResidueContent from './StructureTreeSectionRowResidueContent.vue'
import AtomContent from './StructureTreeSectionRowAtomContent.vue'
import type { VoraMolstar } from '@vrn-vora-front/components-molstar'

defineProps<{ vm: VoraMolstar; row: Row }>()

const reference = useTemplateRef('row')
const floating = useTemplateRef('contextmenu')
onClickOutside(floating, () => {
  isFloatingOpened.value = false
})
const { floatingStyles } = useFloating(reference, floating, {
  placement: 'right-start',
  whileElementsMounted: autoUpdate,
  strategy: 'fixed',
})

const isFloatingOpened = ref(false)
</script>

<template>
  <div
    ref="row"
    class="group/row text-xs px-2 flex items-center justify-between hover:bg-black/10 relative"
    @mouseenter="
      row.target && vm.managers.interaction.highlightOnly(row.target)
    "
    @mouseleave="vm.managers.interaction.clearHighlights()"
    @click.exact="row.target && vm.managers.interaction.selectOnly(row.target)"
    @click.ctrl.exact="
      row.target && vm.managers.interaction.selectToggle(row.target)
    "
    @click.right.exact="isFloatingOpened = !isFloatingOpened"
  >
    <EntryContent
      v-if="row.type === 'entry'"
      :row="row"
    />
    <EntityContent
      v-else-if="row.type === 'entity'"
      :row="row"
    />
    <ChainContent
      v-else-if="row.type === 'chain'"
      :row="row"
    />
    <ResidueContent
      v-else-if="row.type === 'residue'"
      :row="row"
    />
    <AtomContent
      v-else-if="row.type === 'atom'"
      :row="row"
    />

    <IconButton
      category="mdi"
      name="dots-vertical"
      preset="default"
      class="text-gray-600 invisible group-hover/row:visible"
      @click.stop="isFloatingOpened = !isFloatingOpened"
    />
  </div>
  <div
    v-if="row.entryLast"
    class="w-[calc(100%-14px)] ml-[7px] h-0 border-b-[1px] border-white/30"
  ></div>

  <div
    v-if="isFloatingOpened"
    ref="contextmenu"
    class="bg-white border border-gray-300 rounded shadow-lg p-1 text-xs"
    :style="floatingStyles"
  >
    Not implemented yet
  </div>
</template>
