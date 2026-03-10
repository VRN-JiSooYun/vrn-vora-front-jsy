<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import { IconButton, IconifyIcon } from '@vrn-vora-front/components-base'
import type { VoraMolstar } from '@vrn-vora-front/components-molstar'

import type { Row } from './TreeRowMaker'
import ModelContent from './TreeSectionRowModelContent.vue'
import EntityContent from './TreeSectionRowEntityContent.vue'
import ChainContent from './TreeSectionRowChainContent.vue'
import ResidueContent from './TreeSectionRowResidueContent.vue'
import ContextMenu from '../../../contextmenu/ContextMenu.vue'
import { vClickOrDblclick } from '../../../utils/directives/clickOrDblclick'
import { useVoraMolstar } from '../../../voramolstar/store'

const props = defineProps<{ vm: VoraMolstar; row: Row }>()
const emit = defineEmits<{
  selectionctrlclick: []
  selectionshiftclick: []
  selectiondblclick: [event: PointerEvent]
  selectionclick: []
}>()

const reference = useTemplateRef('row')
const isFloatingOpened = ref(false)
const vm$ = useVoraMolstar()
type VisibleExportLease = {
  structure: (typeof props.row)['target']
  dispose: () => Promise<void>
}

function isRowSelected() {
  switch (props.row.type) {
    case 'model':
      return props.row.model.selection.state !== 'none'
    case 'entity':
      return props.row.entity.selection.state !== 'none'
    case 'chain':
      return props.row.chain.selection.state !== 'none'
    case 'residue':
      return props.row.residue.selection.state !== 'none'
  }
}

function getRowModel(row: Row) {
  return props.vm.managers.structure.entries
    .flatMap((entry) => entry.models)
    .find((model) => model.structure.ref === row.entryTarget.ref)
}

async function exportToCif() {
  const filename = (() => {
    switch (props.row.type) {
      case 'model':
        return props.row.model.exportName
      case 'entity':
        return props.row.entity.exportName
      case 'chain':
        return props.row.chain.exportName
      case 'residue':
        return props.row.residue.exportName
    }
  })()

  const target =
    props.row.type === 'model' && props.row.model.transformedStructureRef
      ? props.row.model.transformedStructureRef
      : props.row.target

  const rowModel = getRowModel(props.row)
  let visibleExport: VisibleExportLease | undefined
  try {
    if (rowModel) {
      visibleExport = await rowModel.createVisibleExportStructure(
        target,
        `${filename}_visible_export`,
      )
    }

    const file = props.vm.managers.structure.exportToCif(filename, [
      visibleExport?.structure ?? target,
    ])

    const fileUrl = URL.createObjectURL(file)
    const filea = document.createElement('a')
    filea.href = fileUrl
    filea.download = `${filename}.cif`
    filea.click()
    URL.revokeObjectURL(fileUrl)
  } finally {
    if (visibleExport) await visibleExport.dispose()
  }
}

async function deleteFromTreeContextMenu() {
  // 이미 다중 선택 상태면 그 선택 집합 전체를 삭제하고,
  // 선택이 없으면 현재 우클릭 row를 선택 후 삭제한다.
  const scope = props.row.type === 'residue' ? 'residue' : 'chain'
  vm$.setPreferredDeleteScope(scope)
  if (!isRowSelected()) {
    props.vm.managers.interaction.selectOnly(props.row.target)
    await new Promise((resolve) => setTimeout(resolve, 0))
  }
  await vm$.deleteSelectedTargets(scope)
  isFloatingOpened.value = false
}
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
    class="w-[calc(100%-14px)] ml-1.75 h-0 border-b border-white/30"
  ></div>

  <ContextMenu
    v-if="isFloatingOpened"
    :reference="reference"
    :closeFn="() => (isFloatingOpened = false)"
    class="bg-white border border-gray-300 rounded shadow-lg p-1 text-xs"
  >
    <button
      type="button"
      class="cursor-pointer flex items-center w-full px-1 py-0.5 rounded-sm not-disabled:hover:bg-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed"
      @click="exportToCif"
    >
      <IconifyIcon
        collection="mdi"
        name="file-export-outline"
        class="mr-2"
      />
      Export to CIF
    </button>
    <button
      type="button"
      class="cursor-pointer flex items-center w-full px-1 py-0.5 rounded-sm not-disabled:hover:bg-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed"
      @click="deleteFromTreeContextMenu"
    >
      <IconifyIcon
        collection="mdi"
        name="delete-outline"
        class="mr-2"
      />
      Delete
    </button>
  </ContextMenu>
</template>

<style scoped>
.tree-section-row {
  content-visibility: auto;
  contain-intrinsic-size: auto 22px;
}
</style>
