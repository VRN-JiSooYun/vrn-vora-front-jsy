<script setup lang="ts">
import Dialog from '../dialog/Dialog.vue'
import type { useDialog } from '../dialog/useDialog'

const props = defineProps<{
  dialog: ReturnType<typeof useDialog<unknown, unknown, unknown>>
}>()
</script>

<template>
  <Dialog
    title="Representation"
    :dialog="dialog"
    class="w-[400px] h-[400px] bg-black"
  >
  </Dialog>
</template>
