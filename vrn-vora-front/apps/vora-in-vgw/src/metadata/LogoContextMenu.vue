<script setup lang="ts">
import { ref } from 'vue'
import ContextMenu from '../contextmenu/ContextMenu.vue'
import DependsOn from './DependsOn.vue'
import { useDialog } from '../dialog/useDialog'
import { IconifyIcon } from '@vrn-vora-front/components-base'
import VoraContributors from './VoraContributors.vue'

const reference = ref({ clientX: NaN, clientY: NaN })
const isFloatingOpened = ref(false)

function open(position: { clientX: number; clientY: number }) {
  reference.value = position
  isFloatingOpened.value = true
}
function close() {
  isFloatingOpened.value = false
}

const dependsOnDialog = useDialog()
const voraContributorsOnDialog = useDialog()

defineExpose({
  open,
  close,
})
</script>

<template>
  <ContextMenu
    v-if="isFloatingOpened"
    :reference="reference"
    :closeFn="close"
    class="bg-white border border-gray-300 rounded shadow-lg p-1 text-xs"
  >
    <button
      type="button"
      class="cursor-pointer flex items-center w-full px-1 py-0.5 rounded-sm not-disabled:hover:bg-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed"
      @click="voraContributorsOnDialog.reveal()"
    >
      <IconifyIcon
        collection="codicon"
        name="person"
        class="mr-2"
      />
      Contributors
    </button>
    <button
      type="button"
      class="cursor-pointer flex items-center w-full px-1 py-0.5 rounded-sm not-disabled:hover:bg-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed"
      @click="dependsOnDialog.reveal()"
    >
      <IconifyIcon
        collection="codicon"
        name="wand"
        class="mr-2"
      />
      Depends on
    </button>
  </ContextMenu>

  <VoraContributors :dialog="voraContributorsOnDialog" />
  <DependsOn :dialog="dependsOnDialog" />
</template>
