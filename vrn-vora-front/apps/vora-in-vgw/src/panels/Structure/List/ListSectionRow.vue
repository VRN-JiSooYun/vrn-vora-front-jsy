<script setup lang="ts">
import { vOnClickOutside } from '@vueuse/components'
import { IconifyIcon } from '@vrn-vora-front/components-base'
import type { Row } from '../../../list/ListRowMaker'
import { ref, shallowRef } from 'vue'
import ContextMenu from '../../../contextmenu/ContextMenu.vue'
import { useNotificationStore } from '../../../notification/store'
import { vClickOrDblclick } from '../../../utils/directives/clickOrDblclick'
import { vFocus } from '../../../utils/directives/focus'
import type { VoraStructureEntry } from '@vrn-vora-front/components-molstar'
import { useVoraMolstar } from '../../../voramolstar/store'
import { useList } from '../../../list/store'

const props = defineProps<{
  row: Row
  pinned: boolean
  selected: number
}>()

const vm$ = useVoraMolstar()
const vm = vm$.vm!
const list$ = useList()

const emit = defineEmits<{
  // include
  includeclick: []
  includectrlclick: []
  includeshiftclick: []
  includedblclick: []
  // row
  rowclick: []
  rowctrlclick: []
  rowshiftclick: []
}>()

const isFloatingOpened = ref(false)
const reference = shallowRef<{ clientX: number; clientY: number }>()
function openContextMenu(event: PointerEvent, row: Row) {
  if (row.type === 'model') return

  const { clientX, clientY } = event
  reference.value = { clientX, clientY }
  isFloatingOpened.value = true
}
function closeContextMenu() {
  isFloatingOpened.value = false
}

const isRenaming = ref(false)
const isRenamingTemp = ref('')

function enterRename() {
  isRenamingTemp.value = props.row.title
  isRenaming.value = true
}
function exitRename() {
  isRenaming.value = false
  isRenamingTemp.value = ''
}

function rename(name = '') {
  switch (props.row.type) {
    case 'entry-multimodel':
      {
        const [result, reason] = props.row.entry.rename(name)
        if (result) exitRename()
        else {
          useNotificationStore().push({
            service: 'list',
            type: 'error',
            title: `Rename Entry failed`,
            detail: reason,
          })
        }
      }
      return

    case 'model':
      {
        const [result, reason] = props.row.model.rename(name)
        if (result) exitRename()
        else {
          useNotificationStore().push({
            service: 'list',
            type: 'error',
            title: `Rename Model failed`,
            detail: reason,
          })
        }
      }
      return

    case 'entry-singlemodel':
      {
        // change entry first
        {
          const [result, reason] = props.row.entry.rename(name)
          if (result) exitRename()
          else {
            useNotificationStore().push({
              service: 'list',
              type: 'error',
              title: `Rename Entry failed`,
              detail: reason,
            })
          }
        }
        // then change model
        {
          const [result, reason] = props.row.model.rename(name)
          if (result) exitRename()
          else {
            useNotificationStore().push({
              service: 'list',
              type: 'error',
              title: `Rename Model failed`,
              detail: reason,
            })
          }
        }
      }
      return
  }
}

function setStars(stars: 1 | 2 | 3) {
  if (props.row.type === 'entry-multimodel') return

  const current = props.row.model.metadata.stars

  if (current === stars) {
    props.row.model.setStars(0)
  } else {
    props.row.model.setStars(stars)
  }
}

function download(entry: VoraStructureEntry) {
  if (typeof entry.data.data === 'string') {
    const file = entry.dataFile

    const tempUrl = URL.createObjectURL(file)
    try {
      const a = document.createElement('a')
      a.href = tempUrl
      a.download = file.name
      a.click()
    } finally {
      URL.revokeObjectURL(tempUrl)
    }
  }
}

function isRowSelected(row: Row) {
  switch (row.type) {
    case 'entry-multimodel':
      return row.entry.models.some((model) =>
        list$.selecteds.has(model.model.ref),
      )
    case 'entry-singlemodel':
    case 'model':
      return list$.selecteds.has(row.id)
  }
}

async function deleteEntryOrSelectedEntries(row: Row) {
  if (row.type === 'model') return

  closeContextMenu()

  if (list$.selecteds.size === 0 || isRowSelected(row) === false) {
    await row.entry.delete()
    return
  }

  const selectedModelRefs = list$.selecteds
  const entriesToDelete = vm$.entries.filter((entry) =>
    entry.models.some((model) => selectedModelRefs.has(model.model.ref)),
  )

  if (entriesToDelete.length === 0) {
    await row.entry.delete()
    return
  }

  await vm.cmd.deleteObjects(entriesToDelete.map((entry) => entry.data))
}

function highlightOnly(row: Row) {
  switch (row.type) {
    case 'entry-multimodel':
      row.entry.models.forEach((model) => {
        vm.managers.interaction.addHighlight(model.structure)
      })
      break
    case 'entry-singlemodel':
      vm.managers.interaction.addHighlight(row.entry.firstModel.structure)
      break
    case 'model':
      vm.managers.interaction.addHighlight(row.model.structure)
      break

    default:
      break
  }
}
</script>

<template>
  <tr
    class="list-section-row divide-x divide-white/20 hover:bg-white/50 cursor-pointer"
    :class="[
      row.type === 'entry-multimodel' &&
        selected === 1 &&
        'bg-green-800/40 text-white',
      row.type === 'entry-multimodel' &&
        selected < 1 &&
        selected > 0 &&
        'bg-green-500/20 text-white',

      ((row.type === 'entry-multimodel' && selected === 0) ||
        row.type !== 'entry-multimodel') &&
        'odd:bg-white/10 even:bg-white/30',
    ]"
    @click.ctrl.exact="emit('rowctrlclick')"
    @click.shift.exact="emit('rowshiftclick')"
    @click.exact="emit('rowclick')"
    @contextmenu="openContextMenu($event, row)"
    @mouseenter="highlightOnly(row)"
    @mouseleave="vm.managers.interaction.clearHighlights()"
  >
    <!-- draggable="true"
    @dragend="console.log($event)" -->
    <td class="text-right pr-1">{{ row.rowNum }}</td>
    <td
      v-click-or-dblclick.stop="{
        click: (event) => {
          switch (true) {
            case event.ctrlKey && event.shiftKey:
              return
            case event.ctrlKey:
              return emit('includectrlclick')
            case event.shiftKey:
              return emit('includeshiftclick')
            default:
              return emit('includeclick')
          }
        },
        dblclick: () => emit('includedblclick'),
      }"
    >
      <div class="w-full h-full flex justify-center items-center">
        <template v-if="row.type === 'entry-multimodel'">
          {{ row.include }}
        </template>
        <span
          v-else
          class="inline-block relative text-base"
        >
          <IconifyIcon
            class="text-blue-600"
            collection="codicon"
            :name="row.include ? 'circle-large-filled' : 'circle-large'"
          />
          <IconifyIcon
            v-if="pinned"
            class="absolute left-1/2 top-1/2 -translate-1/2 text-white text-[10px] pointer-events-none"
            collection="bi"
            name="pin-fill"
          />
        </span>
      </div>
    </td>
    <td
      class="px-1 py-0.5 google-sans-code"
      :class="[
        row.type !== 'entry-multimodel' &&
          selected === 1 &&
          'bg-blue-500/40 text-white',
      ]"
      :title="row.title"
    >
      <div class="w-full h-full flex flex-row gap-1 items-center">
        <IconifyIcon
          v-if="row.type === 'entry-multimodel'"
          collection="fluent"
          name="chevron-down-12-filled"
          class="mx-0.5 text-gray-900 cursor-pointer transition-transform duration-500"
          :class="{
            'rotate-0': !row.isCollapsed,
            '-rotate-90': row.isCollapsed,
          }"
          @click="row.entry.toggleCollapsed()"
        />
        <IconifyIcon
          v-else-if="row.type === 'model'"
          collection="mdi"
          name="arrow-right-bottom"
          class="mx-0.5 text-gray-900"
        />

        <span
          v-if="isRenaming === false"
          class="w-full inline-flex flex-row items-center truncate"
          @dblclick="enterRename"
        >
          {{ row.title }}
        </span>
        <input
          v-else
          v-model="isRenamingTemp"
          v-on-click-outside="exitRename"
          v-focus
          type="text"
          class="w-full bg-white text-black rounded px-1"
          @keydown.esc="exitRename"
          @keydown.enter="rename(isRenamingTemp)"
        />
      </div>
    </td>
    <td
      class="text-center"
      @click.stop
    >
      <div
        v-if="row.type !== 'entry-multimodel'"
        class="flex flex-row justify-center gap-0.5 text-[18px]"
      >
        <IconifyIcon
          v-for="n in 3"
          :key="n"
          collection="fluent"
          name="star-12-filled"
          class="hover:text-orange-300"
          :class="{
            'text-orange-400': row.stars >= n,
            'text-white': row.stars < n,
          }"
          @click="setStars(n as 1 | 2 | 3)"
        />
      </div>
    </td>

    <ContextMenu
      v-if="isFloatingOpened"
      :reference="reference"
      :closeFn="closeContextMenu"
      class="bg-white border border-gray-300 rounded shadow-lg p-1 text-xs"
    >
      <button
        v-if="
          row.type === 'entry-singlemodel' || row.type === 'entry-multimodel'
        "
        type="button"
        class="cursor-pointer flex items-center w-full px-1 py-0.5 rounded-sm not-disabled:hover:bg-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed"
        @click="deleteEntryOrSelectedEntries(row)"
      >
        <IconifyIcon
          collection="codicon"
          name="trash"
          class="mr-2"
        />
        Delete
      </button>

      <button
        v-if="
          row.type === 'entry-singlemodel' || row.type === 'entry-multimodel'
        "
        type="button"
        class="cursor-pointer flex items-center w-full px-1 py-0.5 rounded-sm not-disabled:hover:bg-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed"
        @click="(enterRename(), closeContextMenu())"
      >
        <IconifyIcon
          collection="mdi"
          name="rename"
          class="mr-2"
        />
        Rename
      </button>
      <button
        v-if="
          row.type === 'entry-singlemodel' || row.type === 'entry-multimodel'
        "
        type="button"
        class="cursor-pointer flex items-center w-full px-1 py-0.5 rounded-sm not-disabled:hover:bg-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed"
        @click="(download(row.entry), closeContextMenu())"
      >
        <IconifyIcon
          collection="codicon"
          name="desktop-download"
          class="mr-2"
        />
        Download (Origin)
      </button>
    </ContextMenu>
  </tr>
</template>

<style scoped>
.list-section-row {
  content-visibility: auto;
  contain-intrinsic-size: auto 20px;
}
</style>
