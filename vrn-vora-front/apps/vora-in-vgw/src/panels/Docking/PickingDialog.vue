<script setup lang="ts">
import Dialog from '../../dialog/Dialog.vue'
import type { useDialog } from '../../dialog/useDialog'

const props = defineProps<{
  dialog: ReturnType<typeof useDialog<string, unknown, unknown>>
}>()

props.dialog.onReveal((jobId) => {
  console.log('Revealed with jobId:', jobId)
})

props.dialog.onConfirm((jobId) => {
  console.log('Confirmed with jobId:', jobId)
})

props.dialog.onCancel((reason) => {
  console.log('Cancelled due to:', reason)
})
</script>

<template>
  <Dialog
    title="Picking from Docking Jobs"
    :dialog="dialog"
    class="w-[50vw] min-w-[500px] max-w-[800px] h-[80vh] min-h-[400px] max-h-[650px]"
  >
  </Dialog>
</template>
