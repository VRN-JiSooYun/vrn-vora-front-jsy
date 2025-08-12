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

const checkbox = useTemplateRef('checkbox')
const visible = ref(false)
onMounted(() => {
  const update = () => {
    visible.value = props.entry.dataVisible
    if (checkbox.value) checkbox.value.checked = visible.value
  }

  update()

  const stateUpdated$ = props.vm.cmd.watchStateUpdated(props.entry.data, update)
  onBeforeUnmount(() => stateUpdated$.unsubscribe())
})

function toggleThisEntry() {
  props.entry.setDataVisiblity(!props.entry.dataVisible)
}

function showThisEntryOnly() {
  props.vm.managers.structure.entries
    .filter((e) => e !== props.entry)
    .forEach((e) => e.setDataVisiblity(false))

  props.entry.setDataVisiblity(true)
  visible.value = true
  if (checkbox.value) checkbox.value.checked = visible.value
}
</script>

<template>
  <div
    ref="row"
    class="group/row px-2 py-[1px] flex items-center justify-between"
    @click.right.self="isFloatingOpened = true"
  >
    <div class="flex items-center">
      <input
        ref="checkbox"
        class="mr-1"
        type="checkbox"
        :checked="visible"
        @click.exact="showThisEntryOnly"
        @click.ctrl.exact="toggleThisEntry"
      />
      <span class="font-semibold text-sm group-hover/row:underline">
        {{ entry.data.obj!.label }}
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
    class="bg-white border border-gray-300 rounded shadow-lg p-1 text-base"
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
