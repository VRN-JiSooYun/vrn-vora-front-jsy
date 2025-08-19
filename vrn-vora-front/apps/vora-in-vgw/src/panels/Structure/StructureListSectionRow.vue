<script setup lang="ts">
import { autoUpdate, useFloating } from '@floating-ui/vue'
import { IconButton, IconifyIcon } from '@vrn-vora-front/components-base'
import type {
  VoraMolstar,
  VoraStructureEntry,
} from '@vrn-vora-front/components-molstar'
import { onClickOutside } from '@vueuse/core'
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'

const props = defineProps<{
  vm: VoraMolstar
  entry: VoraStructureEntry
}>()

const emit = defineEmits<{
  (e: 'click'): void
  (e: 'ctrlclick'): void
  (e: 'shiftclick'): void
}>()

const reference = useTemplateRef('row')
const floating = useTemplateRef('contextmenu')
onClickOutside(floating, () => {
  isFloatingOpened.value = false
})
const { floatingStyles } = useFloating(reference, floating, {
  placement: 'right-start',
  whileElementsMounted: autoUpdate,
})

const isFloatingOpened = ref(false)

const label = ref(props.entry.data.obj!.label)
const visible = ref(false)
onMounted(() => {
  const update = () => {
    label.value = props.entry.data.obj!.label
    visible.value = props.entry.dataVisible
  }
  update()

  const stateUpdated$ = props.vm.cmd.watchStateUpdated(props.entry.data, update)
  onBeforeUnmount(() => stateUpdated$.unsubscribe())
})

function rename() {
  const newLabel = (prompt('Enter new label:', label.value) ?? '').trim()
  if (newLabel.length === 0) return

  props.vm.cmd.updateLabel(props.entry.data, newLabel)
}
</script>

<template>
  <div
    ref="row"
    class="group/row px-2 py-[1px] flex items-center justify-between hover:bg-black/10"
    @click.right.self="isFloatingOpened = true"
  >
    <div class="flex items-center">
      <IconifyIcon
        class="mr-1 text-blue-700"
        collection="codicon"
        :name="visible ? 'circle-large-filled' : 'circle-large'"
        @click.exact="emit('click')"
        @click.ctrl.exact="emit('ctrlclick')"
        @click.shift.exact="emit('shiftclick')"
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
      @click="isFloatingOpened = !isFloatingOpened"
    />
  </div>

  <div
    v-if="isFloatingOpened"
    ref="contextmenu"
    class="bg-white border border-gray-300 rounded shadow-lg p-1 text-xs"
    :style="floatingStyles"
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
  </div>
</template>
