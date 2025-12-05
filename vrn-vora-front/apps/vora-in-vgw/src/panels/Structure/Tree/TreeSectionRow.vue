<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import { IconButton } from '@vrn-vora-front/components-base'
import type { VoraMolstar } from '@vrn-vora-front/components-molstar'

import type { Row } from './TreeRowMaker'
import ModelContent from './TreeSectionRowModelContent.vue'
import EntityContent from './TreeSectionRowEntityContent.vue'
import ChainContent from './TreeSectionRowChainContent.vue'
import ResidueContent from './TreeSectionRowResidueContent.vue'
import ContextMenu from '../../../contextmenu/ContextMenu.vue'
import { vClickOrDblclick } from '../../../utils/directives/clickOrDblclick'

defineProps<{ vm: VoraMolstar; row: Row }>()
const emit = defineEmits<{
  selectionctrlclick: []
  selectionshiftclick: []
  selectiondblclick: [event: PointerEvent]
  selectionclick: []
}>()

const reference = useTemplateRef('row')
const isFloatingOpened = ref(false)
</script>

<template>
  <div
    ref="row"
    v-click-or-dblclick="{
      click: (event) => {
        switch (true) {
          case event.ctrlKey && event.shiftKey:
            return
          case event.ctrlKey:
            return emit('selectionctrlclick')
          case event.shiftKey:
            return emit('selectionshiftclick')
          default:
            return emit('selectionclick')
        }
      },
      dblclick: (event) => emit('selectiondblclick', event),
    }"
    class="tree-section-row group/row text-xs px-2 flex items-center justify-between hover:bg-black/10 relative google-sans-code"
    @mouseenter="
      row.target && vm.managers.interaction.highlightOnly(row.target)
    "
    @mouseleave="vm.managers.interaction.clearHighlights()"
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

    <IconButton
      category="codicon"
      name="kebab-vertical"
      preset="default"
      class="text-gray-600 invisible group-hover/row:visible absolute top-0 right-2"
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

<style scoped>
.tree-section-row {
  content-visibility: auto;
  contain-intrinsic-size: auto 22px;
}
</style>
