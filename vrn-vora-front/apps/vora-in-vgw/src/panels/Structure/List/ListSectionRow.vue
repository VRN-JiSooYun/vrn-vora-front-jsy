<script setup lang="ts">
import { IconifyIcon } from '@vrn-vora-front/components-base'
import type { Row } from './ListRowMaker'
import { ref, shallowRef } from 'vue'
import ContextMenu from '../../../overlays/ContextMenu.vue'
import { useNotificationStore } from '../../../stores/notification'
import { vClickOrDblclick } from '../../../utils/clickOrDblclick'

const props = defineProps<{
  row: Row
  pinned: boolean
  selected: number
}>()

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
function openContextMenu(event: PointerEvent) {
  const { clientX, clientY } = event
  reference.value = { clientX, clientY }
  isFloatingOpened.value = true
}
function closeContextMenu() {
  isFloatingOpened.value = false
}

function rename() {
  if (props.row.type !== 'entry-singlemodel') return

  const [result, detail] = props.row.entry.rename(
    prompt('Enter new name', '') ?? '',
  )

  if (result === false)
    useNotificationStore().push({
      service: 'list',
      type: 'error',
      title: `Rename failed`,
      detail,
    })

  closeContextMenu()
}
</script>

<template>
  <tr
    class="divide-x divide-white hover:bg-white/50"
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
    @contextmenu="openContextMenu($event)"
  >
    <!-- draggable="true"
    @dragend="console.log($event)" -->
    <td class="w-10 text-right pr-1">{{ row.rowNum }}</td>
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
      class="w-8"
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
      class="px-1 py-0.5 flex flex-row gap-1"
      :class="[
        row.type !== 'entry-multimodel' &&
          selected === 1 &&
          'bg-blue-500/40 text-white',
      ]"
    >
      <IconifyIcon
        v-if="row.type === 'entry-multimodel'"
        collection="codicon"
        :name="row.isCollapsed ? 'chevron-right' : 'chevron-down'"
        class="cursor-pointer"
        @click="row.entry.toggleCollapsed()"
      />
      <span class="w-full inline-block truncate">
        {{ row.title }}
      </span>
    </td>
    <td
      class="w-16 text-center"
      @click.stop
    >
      <div
        v-if="row.type !== 'entry-multimodel'"
        class="flex flex-row justify-center gap-1"
      >
        <IconifyIcon
          v-for="n in 3"
          :key="n"
          collection="codicon"
          :name="row.stars >= n ? 'star-full' : 'star-empty'"
          class="text-yellow-600 hover:text-amber-900"
        />
      </div>
    </td>

    <ContextMenu
      v-if="isFloatingOpened && row.type === 'entry-singlemodel'"
      :reference="reference"
      :closeFn="closeContextMenu"
      class="bg-white border border-gray-300 rounded shadow-lg p-1 text-xs"
    >
      <button
        type="button"
        class="cursor-pointer flex items-center w-full px-1 py-0.5 rounded-sm not-disabled:hover:bg-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed"
        @click="row.entry.delete()"
      >
        <IconifyIcon
          collection="codicon"
          name="trash"
          class="mr-2"
        />
        Delete
      </button>
      <button
        type="button"
        class="cursor-pointer flex items-center w-full px-1 py-0.5 rounded-sm not-disabled:hover:bg-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed"
        @click="rename"
      >
        <IconifyIcon
          collection="mdi"
          name="rename"
          class="mr-2"
        />
        Rename
      </button>
      <button
        type="button"
        class="cursor-pointer flex items-center w-full px-1 py-0.5 rounded-sm not-disabled:hover:bg-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed"
        :disabled="true"
        @click="row.entry.delete()"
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
