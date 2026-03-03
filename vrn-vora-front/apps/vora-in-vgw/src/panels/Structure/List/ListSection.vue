<script setup lang="ts">
import { PanelSection } from '@vrn-vora-front/components-base'
import { type Row } from '../../../list/ListRowMaker'
import ListSectionRow from './ListSectionRow.vue'
import { useList } from '../../../list/store'
import { useVoraMolstar } from '../../../voramolstar/store'
import { watch } from 'vue'

const initialListSectionHeight = globalThis.window.innerHeight * 0.6

const list$ = useList()
const vm$ = useVoraMolstar()

function getSelected(row: Row) {
  if (row.type === 'entry-multimodel') {
    return (
      row.entry.models.filter((model) => list$.selecteds.has(model.model.ref))
        .length / row.entry.models.length
    )
  } else {
    return list$.selecteds.has(row.id) ? 1 : 0
  }
}

let lastClickedSelected = null as Row | null

function handleRowCtrlClick(row: Row) {
  switch (row.type) {
    case 'entry-multimodel':
      if (getSelected(row) === 1) {
        for (const m of row.entry.models) list$.selecteds.delete(m.model.ref)
      } else {
        for (const m of row.entry.models) list$.selecteds.add(m.model.ref)
      }

      break

    case 'model':
    case 'entry-singlemodel':
      if (list$.selecteds.has(row.id)) {
        list$.selecteds.delete(row.id)
      } else {
        list$.selecteds.add(row.id)
      }
      break
  }
  lastClickedSelected = row
}
function handleRowShiftClick(row: Row) {
  if (lastClickedSelected == null) {
    handleRowClick(row)
    return
  }

  const lastIndex = list$.rows.findIndex(
    (r) => r.id === lastClickedSelected?.id,
  )
  const currentIndex = list$.rows.findIndex((r) => r.id === row.id)
  if (lastIndex === -1 || currentIndex === -1) {
    handleRowClick(row)
    return
  }
  const [start, end] = [lastIndex, currentIndex].sort((a, b) => a - b) as [
    number,
    number,
  ]

  list$.rows.slice(start, end + 1).forEach((r) => {
    switch (r.type) {
      case 'entry-singlemodel':
      case 'model':
        list$.selecteds.add(r.id)
    }
  })

  if (row.type === 'entry-multimodel')
    for (const m of row.entry.models) list$.selecteds.add(m.model.ref)

  lastClickedSelected = row
}
function handleRowClick(row: Row) {
  list$.selecteds.clear()
  switch (row.type) {
    case 'entry-multimodel':
      row.entry.models.forEach((m) => list$.selecteds.add(m.model.ref))
      break
    case 'model':
    case 'entry-singlemodel':
      list$.selecteds.add(row.id)
      break
  }

  lastClickedSelected = row
}

let lastClickedInclude = null as Row | null

function handleIncludeCtrlClick(row: Row) {
  if (row.type === 'entry-multimodel') return

  row.model.setModelVisibility(!row.model.modelVisible)
  lastClickedInclude = row
}
function handleIncludeShiftClick(row: Row) {
  if (lastClickedInclude == null) {
    handleIncludeClick(row)
    return
  }
  const lastIndex = list$.rows.findIndex((r) => r.id === lastClickedInclude?.id)
  const currentIndex = list$.rows.findIndex((r) => r.id === row.id)
  if (lastIndex === -1 || currentIndex === -1) {
    handleIncludeClick(row)
    return
  }
  const [start, end] = [lastIndex, currentIndex].sort((a, b) => a - b) as [
    number,
    number,
  ]

  list$.rows.slice(start, end + 1).forEach((r) => {
    switch (r.type) {
      case 'entry-singlemodel':
      case 'model':
        r.model.setModelVisibility(true)
    }
  })

  if (row.type === 'entry-multimodel')
    for (const m of row.entry.models) m.setModelVisibility(true)

  lastClickedInclude = row
}
function handleIncludeDblClick(row: Row) {
  if (row.type === 'entry-multimodel') return

  if (list$.pinneds.has(row.id)) {
    list$.pinneds.delete(row.id)
  } else {
    if (row.model.modelVisible === false) row.model.setModelVisibility(true)
    list$.pinneds.add(row.id)
  }

  lastClickedInclude = row
}
function handleIncludeClick(row: Row) {
  if (row.type === 'entry-multimodel') return

  // Hide every unpinned model first, then show only the clicked one.
  const allModels = vm$.vm?.managers.structure.entries.flatMap((e) => e.models) ?? []
  allModels
    .filter((model) => list$.pinneds.has(model.model.ref) === false)
    .forEach((model) => model.setModelVisibility(false))

  row.model.setModelVisibility(true)
  vm$.vm?.plugin.canvas3d?.requestDraw()
  requestAnimationFrame(() => {
    vm$.vm?.plugin.canvas3d?.requestDraw()
  })

  lastClickedInclude = row
}

watch(
  () => list$.rows,
  () => {
    if (lastClickedInclude != null) {
      const lastId = lastClickedInclude.id
      if (!list$.rows.some((r) => r.id === lastId)) lastClickedInclude = null
    }

    if (lastClickedSelected != null) {
      const lastId = lastClickedSelected.id
      if (!list$.rows.some((r) => r.id === lastId)) lastClickedSelected = null
    }
  },
)
</script>

<template>
  <PanelSection
    title="list"
    :initial="{
      open: true,
      height: initialListSectionHeight,
    }"
  >
    <table class="table-fixed w-full border-collapse text-xs google-sans-code">
      <thead class="sticky z-10 top-0 bg-gray-600 text-white font-normal">
        <tr class="divide-x divide-white/20">
          <th class="w-10 py-1 font-normal">Row</th>
          <th class="w-8 py-1 font-normal">In</th>
          <th class="py-1 font-normal">Title</th>
          <th class="w-16 py-1 font-normal">Stars</th>
        </tr>
      </thead>

      <tbody>
        <ListSectionRow
          v-for="row in list$.rows"
          :key="row.id"
          :pinned="list$.pinneds.has(row.id)"
          :selected="getSelected(row)"
          :row="row"
          @rowctrlclick="handleRowCtrlClick(row)"
          @rowshiftclick="handleRowShiftClick(row)"
          @rowclick="handleRowClick(row)"
          @includectrlclick="handleIncludeCtrlClick(row)"
          @includeshiftclick="handleIncludeShiftClick(row)"
          @includedblclick="handleIncludeDblClick(row)"
          @includeclick="handleIncludeClick(row)"
        />

        <tr
          v-if="list$.rows.length === 0"
          class="text-center text-white font-bold"
        >
          <td
            class="py-8"
            colspan="4"
          >
            No structures loaded
          </td>
        </tr>
      </tbody>
    </table>
  </PanelSection>
</template>
