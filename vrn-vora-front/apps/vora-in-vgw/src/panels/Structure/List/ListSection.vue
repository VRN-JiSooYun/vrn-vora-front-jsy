<script setup lang="ts">
import { computed, reactive } from 'vue'
import { PanelSection } from '@vrn-vora-front/components-base'
import type { VoraStructureEntry } from '@vrn-vora-front/components-molstar'
import { getRows, type Row } from './ListRowMaker'
import ListSectionRow from './ListSectionRow.vue'

const props = defineProps<{
  entries: VoraStructureEntry[]
}>()

const initialListSectionHeight = globalThis.window.innerHeight * 0.6

const rows = computed(() => getRows(props.entries, pinneds))

const selecteds = reactive(new Set<string>()) // model ref id
const pinneds = reactive(new Set<string>()) // model ref id

function getSelected(row: Row) {
  if (row.type === 'entry-multimodel') {
    return (
      row.entry.models.filter((model) => selecteds.has(model.model.ref))
        .length / row.entry.models.length
    )
  } else {
    return selecteds.has(row.id) ? 1 : 0
  }
}

let lastClickedSelected = null as Row | null

function handleRowCtrlClick(row: Row) {
  switch (row.type) {
    case 'entry-multimodel':
      if (getSelected(row) === 1) {
        for (const m of row.entry.models) selecteds.delete(m.model.ref)
      } else {
        for (const m of row.entry.models) selecteds.add(m.model.ref)
      }

      break

    case 'model':
    case 'entry-singlemodel':
      if (selecteds.has(row.id)) {
        selecteds.delete(row.id)
      } else {
        selecteds.add(row.id)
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

  const lastIndex = rows.value.findIndex(
    (r) => r.id === lastClickedSelected?.id,
  )
  const currentIndex = rows.value.findIndex((r) => r.id === row.id)
  if (lastIndex === -1 || currentIndex === -1) {
    handleRowClick(row)
    return
  }
  const [start, end] = [lastIndex, currentIndex].sort((a, b) => a - b) as [
    number,
    number,
  ]

  rows.value.slice(start, end + 1).forEach((r) => {
    switch (r.type) {
      case 'entry-singlemodel':
      case 'model':
        selecteds.add(r.id)
    }
  })

  if (row.type === 'entry-multimodel')
    for (const m of row.entry.models) selecteds.add(m.model.ref)

  lastClickedSelected = row
}
function handleRowClick(row: Row) {
  selecteds.clear()
  switch (row.type) {
    case 'entry-multimodel':
      row.entry.models.forEach((m) => selecteds.add(m.model.ref))
      break
    case 'model':
    case 'entry-singlemodel':
      selecteds.add(row.id)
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
  const lastIndex = rows.value.findIndex((r) => r.id === lastClickedInclude?.id)
  const currentIndex = rows.value.findIndex((r) => r.id === row.id)
  if (lastIndex === -1 || currentIndex === -1) {
    handleIncludeClick(row)
    return
  }
  const [start, end] = [lastIndex, currentIndex].sort((a, b) => a - b) as [
    number,
    number,
  ]

  rows.value.slice(start, end + 1).forEach((r) => {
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

  if (pinneds.has(row.id)) {
    pinneds.delete(row.id)
  } else {
    if (row.model.modelVisible === false) row.model.setModelVisibility(true)
    pinneds.add(row.id)
  }

  lastClickedInclude = row
}
function handleIncludeClick(row: Row) {
  if (row.type === 'entry-multimodel') return

  rows.value
    .filter((row) => row.type !== 'entry-multimodel')
    .filter((row) => pinneds.has(row.id) === false)
    .forEach((row) => row.model.setModelVisibility(false))

  row.model.setModelVisibility(true)

  lastClickedInclude = row
}
</script>

<template>
  <PanelSection
    title="list"
    :initial="{
      open: true,
      height: initialListSectionHeight,
    }"
  >
    <table class="table-fixed w-full border-collapse text-xs">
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
          v-for="row in rows"
          :key="row.id"
          :pinned="pinneds.has(row.id)"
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
          v-if="rows.length === 0"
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
