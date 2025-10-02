<script setup lang="ts">
import { IconifyIcon } from '@vrn-vora-front/components-base'
import type { Row } from './ListRowMaker'
import { ref, shallowRef } from 'vue'
import type { ReferenceElement } from '@floating-ui/vue'
import ContextMenu from '../../../overlays/ContextMenu.vue'
import { useNotificationStore } from '../../../stores/notification'

const props = defineProps<{
  row: Row
}>()

const isFloatingOpened = ref(false)
const reference = shallowRef<ReferenceElement>()
function openContextMenu(event: PointerEvent) {
  const { clientX, clientY } = event

  reference.value = {
    getBoundingClientRect() {
      return {
        width: 0,
        height: 0,
        x: clientX,
        y: clientY,
        left: clientX,
        right: clientX,
        top: clientY,
        bottom: clientY,
      }
    },
  }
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
    class="divide-x divide-white odd:bg-white/10 even:bg-white/30 hover:bg-white/50"
    draggable="true"
    @dragend="console.log($event)"
    @contextmenu="openContextMenu($event)"
  >
    <td class="w-10 text-right pr-1">{{ row.rowNum }}</td>
    <td class="w-8 text-center">{{ row.include }}</td>
    <td class="px-1 py-0.5 flex flex-row gap-1">
      <IconifyIcon
        v-if="row.type === 'entry-multimodel'"
        collection="codicon"
        :name="row.isCollapsed ? 'chevron-right' : 'chevron-down'"
        class="cursor-pointer"
      />
      <span class="w-full inline-block truncate">
        {{ row.title }}
      </span>
    </td>
    <td class="w-16 text-center">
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
