<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'
import { IconButton, IconifyIcon } from '@vrn-vora-front/components-base'
import type {
  VoraMolstar,
  VoraStructureEntry,
} from '@vrn-vora-front/components-molstar'
import { delay, mergeMap, of, Subject, takeUntil } from 'rxjs'
import { Color } from 'molstar/lib/mol-util/color'
import ContextMenu from '../../overlays/ContextMenu.vue'
import { useNotificationStore } from '../../stores/notification'

const props = defineProps<{
  vm: VoraMolstar
  entry: VoraStructureEntry
  pinned: boolean
}>()

const emit = defineEmits<{
  (e: 'click'): void
  (e: 'ctrlclick'): void
  (e: 'shiftclick'): void
  (e: 'dblclick'): void
}>()

const reference = useTemplateRef('row')
const isFloatingOpened = ref(false)

const dblclick$ = new Subject<MouseEvent>()
const click$ = new Subject<MouseEvent>()

onMounted(() => {
  const sub1 = dblclick$.subscribe(() => {
    emit('dblclick')
  })
  const sub2 = click$
    .pipe(mergeMap((ev) => of(ev).pipe(delay(200), takeUntil(dblclick$))))
    .subscribe(() => {
      emit('click')
    })

  onBeforeUnmount(() => {
    sub1.unsubscribe()
    sub2.unsubscribe()
    dblclick$.complete()
    click$.complete()
  })
})

// TODO: refactor with @vueuse/rxjs or rxjs utils
const label = ref(props.entry.data.obj!.label)
const visible = ref(false)
onMounted(() => {
  // const update = () => {
  //   label.value = props.entry.data.obj!.label
  //   visible.value = props.entry.dataVisible
  // }
  // update()
  // const stateUpdated$ = props.vm.cmd.watchStateUpdated(props.entry.data, update)
  // onBeforeUnmount(() => stateUpdated$.unsubscribe())
})

function rename() {
  const noti$ = useNotificationStore()
  const newLabel = (prompt('Enter new label:', label.value) ?? '').trim()
  if (newLabel.length === 0) {
    noti$.push({
      type: 'error',
      service: 'structure',
      title: 'Label cannot be empty.',
    })
    return
  }
  if (label.value === newLabel) {
    noti$.push({
      type: 'error',
      service: 'structure',
      title: 'Label is the same as the current one.',
    })
    return
  }
  if (
    props.vm.managers.structure.entries.some(
      (e) => e.data.obj?.label === newLabel,
    )
  ) {
    noti$.push({
      type: 'error',
      service: 'structure',
      title: 'Label already exists.',
    })
    return
  }

  props.vm.cmd.updateLabel(props.entry.data, newLabel)
}
</script>

<template>
  <div
    ref="row"
    class="group/row pl-[6px] py-[1px] flex items-center justify-between hover:bg-black/10"
    @contextmenu="isFloatingOpened = true"
    @mouseleave="vm.managers.interaction.clearHighlights()"
  >
    <!-- @mouseenter="vm.managers.interaction.highlightOnly(entry.structure)" -->
    <div class="flex items-center">
      <div class="relative mr-1">
        <IconifyIcon
          class="text-blue-700"
          collection="codicon"
          :name="visible ? 'circle-large-filled' : 'circle-large'"
          @dblclick.exact="dblclick$.next($event)"
          @click.exact="click$.next($event)"
          @click.ctrl.exact="emit('ctrlclick')"
          @click.shift.exact="emit('shiftclick')"
        />
        <IconifyIcon
          v-if="pinned"
          class="absolute left-1/2 top-1/2 -translate-1/2 text-white text-[10px] pointer-events-none"
          collection="bi"
          name="pin-fill"
        />
      </div>

      <IconifyIcon
        class="mr-1 text-xs"
        collection="bi"
        name="square-fill"
        :style="{ color: Color.toHexStyle(props.entry.color) }"
      />
      <span class="font-semibold text-sm group-hover/row:underline">
        {{ label }}
      </span>
    </div>

    <IconButton
      category="mdi"
      name="dots-vertical"
      preset="default"
      class="text-gray-600 invisible group-hover/row:visible"
      @click="isFloatingOpened = true"
    />
  </div>

  <ContextMenu
    v-if="isFloatingOpened"
    :reference="reference"
    :closeFn="() => (isFloatingOpened = false)"
    class="bg-white border border-gray-300 rounded shadow-lg p-1 text-xs"
  >
    <button
      type="button"
      class="cursor-pointer flex items-center w-full px-1 py-0.5 rounded-sm not-disabled:hover:bg-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed"
      @click="entry.delete()"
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
      @click="entry.delete()"
    >
      <IconifyIcon
        collection="codicon"
        name="desktop-download"
        class="mr-2"
      />
      Download (Origin)
    </button>
  </ContextMenu>
</template>
