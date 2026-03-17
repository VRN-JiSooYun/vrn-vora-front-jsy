<script setup lang="ts">
import { ref } from 'vue'
import Dialog from '../dialog/Dialog.vue'
import type { useDialog } from '../dialog/useDialog'

const props = defineProps<{
  dialog: ReturnType<typeof useDialog<string, string | null, null>>
}>()

const password = ref('')

props.dialog.onReveal((filename) => {
  password.value = ''
  _filename.value = filename
})

const _filename = ref('')

function confirm() {
  props.dialog.confirm(password.value.trim() || null)
}
</script>

<template>
  <Dialog
    :dialog="dialog"
    title="Session File Password Required"
  >
    <div class="p-4 flex flex-col gap-4 min-w-[360px]">
      <p class="text-sm text-black/70">
        <span class="font-semibold text-black">{{ _filename }}</span>
        is password-protected. Please enter the password to load it.
      </p>
      <label class="flex flex-col gap-1 text-sm font-semibold">
        Password
        <input
          v-model="password"
          type="password"
          class="rounded border border-black/30 bg-white px-3 py-2 font-normal"
          placeholder="Enter password"
          @keydown.enter="confirm"
        />
      </label>
    </div>
    <template #footer>
      <div class="flex items-center justify-end gap-2 px-3 py-2">
        <button
          type="button"
          class="rounded border border-black/30 bg-white px-3 py-1 text-sm cursor-pointer hover:bg-black/5"
          @click="dialog.cancel()"
        >
          Cancel
        </button>
        <button
          type="button"
          class="rounded border border-black/30 bg-black text-white px-3 py-1 text-sm cursor-pointer disabled:cursor-not-allowed disabled:bg-black/30"
          :disabled="password.trim().length === 0"
          @click="confirm"
        >
          Load
        </button>
      </div>
    </template>
  </Dialog>
</template>

