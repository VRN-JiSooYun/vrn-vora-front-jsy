<script setup lang="ts">
import { AgGridVue } from 'ag-grid-vue3'
import { useVoraMolstar } from '../voramolstar/store'
import { AgGridTheme } from '../ag-grid-vue/config'
import { computedObservable } from '../utils/composable/rxjs'
import type {
  CellClickedEvent,
  CellDoubleClickedEvent,
} from 'ag-grid-community'
import { IconButton } from '@vrn-vora-front/components-base'
import { useTemplateRef } from 'vue'

const vm$ = useVoraMolstar()

const models = computedObservable(vm$.vm!.managers.structure.changed, () => {
  return vm$.vm!.managers.structure.entries.flatMap((e) => e.models)

  const models = vm$.vm!.managers.structure.entries.flatMap((e) => e.models)

  models.map((model) => {})
})

function handleMoveIncludeToTop() {
  // TODO
}
function handleMoveIncludeUp() {
  // TODO
}
function handleMoveIncludeDown() {
  // TODO
}
function handleMoveIncludeToBottom() {
  // TODO
}

// const clickOrDblClickMap = new WeakMap<HTMLElement, (e: PointerEvent) => void>()
// const DefaultTimeout = 200

// let lastCellClickedEvent:
//   | [ReturnType<typeof setTimeout>, CellClickedEvent]
//   | null = null
function handleRawCellClicked(event: CellClickedEvent) {
  console.log('cell clicked', event)

  const id = setTimeout(() => {}, 1000)
}
function handleRawCellDblclicked(event: CellDoubleClickedEvent) {
  console.log('cell dblclicked', event)
}

const vbc = useTemplateRef('vbc')
</script>

<template>
  <div class="w-full h-full flex flex-row items-stretch">
    <div class="flex flex-col items-stretch mt-[34px]">
      <IconButton
        class="bg-gray-300 py-1 rounded-none! text-black!"
        preset="toolbar"
        category="mdi"
        name="arrow-collapse-up"
        title="Move In Top"
        @click="handleMoveIncludeToTop"
      />
      <IconButton
        class="bg-gray-300 py-1 rounded-none! text-black!"
        preset="toolbar"
        category="mdi"
        name="arrow-up"
        title="Move In Top"
        @click="handleMoveIncludeUp"
      />
      <IconButton
        class="bg-gray-300 py-1 rounded-none! text-black!"
        preset="toolbar"
        category="mdi"
        name="arrow-down"
        title="Move In "
        @click="handleMoveIncludeDown"
      />
      <IconButton
        class="bg-gray-300 py-1 rounded-none! text-black!"
        preset="toolbar"
        category="mdi"
        name="arrow-collapse-down"
        title="Move In Top"
        @click="handleMoveIncludeToBottom"
      />
    </div>
    <AgGridVue
      ref="vbc"
      class="flex-1 w-full h-full"
      :theme="AgGridTheme"
      :getRowId="(event) => event.data.model.ref"
      :columnDefs="[
        {
          headerName: 'Row',
          initialWidth: 100,
          valueGetter: ($event) => $event.data.model.rowIndex + 1,
        },
        { headerName: 'In', initialWidth: 100 },
        { headerName: 'Title', initialWidth: 100 },
        { headerName: 'Stars', initialWidth: 100 },
        { headerName: 'Memo', initialWidth: 100 },
        { headerName: 'Cluster', initialWidth: 100 },
        { headerName: 'Rank ', initialWidth: 100 },
        { headerName: 'Docking Score', initialWidth: 100 },
        { headerName: 'Protein', initialWidth: 100 },
        {
          headerName: 'Docking Program',
          initialWidth: 100,
        },
      ]"
      :rowData="models"
      @cell-clicked="handleRawCellClicked"
      @cell-double-clicked="handleRawCellDblclicked"
    />
  </div>
</template>
