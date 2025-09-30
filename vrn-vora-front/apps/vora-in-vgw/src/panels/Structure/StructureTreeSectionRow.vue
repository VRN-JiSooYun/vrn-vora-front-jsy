<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import { IconButton } from '@vrn-vora-front/components-base'
import type { VoraMolstar } from '@vrn-vora-front/components-molstar'

import type { Row } from './StructureListItemMaker'
import ModelContent from './StructureTreeSectionRowModelContent.vue'
import EntityContent from './StructureTreeSectionRowEntityContent.vue'
import ChainContent from './StructureTreeSectionRowChainContent.vue'
import ResidueContent from './StructureTreeSectionRowResidueContent.vue'
import AtomContent from './StructureTreeSectionRowAtomContent.vue'
import ContextMenu from '../../overlays/ContextMenu.vue'

defineProps<{ vm: VoraMolstar; row: Row }>()

const reference = useTemplateRef('row')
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
    @contextmenu="isFloatingOpened = true"
  >
    <ModelContent
      v-if="row.type === 'model'"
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
      @click.stop="isFloatingOpened = true"
    />
  </div>
  <div
    v-if="row.entryLast"
    class="w-[calc(100%-14px)] ml-[7px] h-0 border-b-[1px] border-white/30"
  ></div>

  <ContextMenu
    v-if="isFloatingOpened"
    :reference="reference"
    :closeFn="() => (isFloatingOpened = false)"
    class="bg-white border border-gray-300 rounded shadow-lg p-1 text-xs"
  >
    Not implemented yet
  </ContextMenu>
</template>
