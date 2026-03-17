<script setup lang="ts">
import { computed, ref } from 'vue'
import Dialog from '../dialog/Dialog.vue'
import type { useDialog } from '../dialog/useDialog'
import { useVoraMolstar } from '../voramolstar/store'
import { useNotificationStore } from '../notification/store'
import { buildDefaultSessionFilename, peekSessionFileMode } from '../voramolstar/session-file'
import type { SessionFileHandle } from '../voramolstar/session-file'
import { hasDefaultSessionFileEncryptionKey } from '../voramolstar/session-file'

type SessionFileDialogMode = 'save' | 'load'

const props = defineProps<{
  dialog: ReturnType<typeof useDialog<SessionFileDialogMode, unknown, unknown>>
}>()

const vm$ = useVoraMolstar()
const noti$ = useNotificationStore()

const mode = ref<SessionFileDialogMode>('save')
const usePassword = ref(false)
const password = ref('')
const filename = ref(buildDefaultSessionFilename())
const selectedFile = ref<File | null>(null)
const selectedFileHandle = ref<SessionFileHandle | null>(null)
const overwriteConfirmed = ref(false)
const overwriteExistingFile = ref(false)
const hasDefaultEncryptionKey = hasDefaultSessionFileEncryptionKey()

const detectedFileMode = ref<'plain' | 'password' | 'app_key' | 'unknown' | null>(null)
const fileNeedsPassword = computed(() => detectedFileMode.value === 'password')

function resetDialog(nextMode: SessionFileDialogMode) {
  mode.value = nextMode
  usePassword.value = false
  password.value = ''
  filename.value = buildDefaultSessionFilename()
  selectedFile.value = null
  selectedFileHandle.value = null
  overwriteConfirmed.value = false
  overwriteExistingFile.value = false
  detectedFileMode.value = null
}

props.dialog.onReveal((nextMode) => {
  resetDialog(nextMode)
  if (nextMode === 'save' && vm$.supportsSessionFileOverwrite) {
    overwriteExistingFile.value = true
    filename.value = vm$.sessionFileName ?? buildDefaultSessionFilename()
  }
})

const canConfirm = computed(() => {
  if (mode.value === 'save') {
    if (!overwriteExistingFile.value && filename.value.trim().length === 0) return false
    if (usePassword.value && password.value.trim().length === 0) return false
    return true
  }

  if (selectedFile.value == null) return false
  if (fileNeedsPassword.value && password.value.trim().length === 0) return false
  if (hasSessionToReplace.value && !overwriteConfirmed.value) return false
  return true
})

const hasSessionToReplace = computed(
  () => vm$.entries.length > 0 || vm$.sessionHistoryEntries.length > 0,
)

async function applySelectedFile(file: File, handle: SessionFileHandle | null = null) {
  selectedFile.value = file
  selectedFileHandle.value = handle
  password.value = ''
  detectedFileMode.value = await peekSessionFileMode(file)
}

async function handleFileChange(event: Event) {
  const input = event.target as HTMLInputElement | null
  const file = input?.files?.[0] ?? null
  if (file == null) {
    selectedFile.value = null
    selectedFileHandle.value = null
    detectedFileMode.value = null
    return
  }
  await applySelectedFile(file)
}

async function pickSessionFileWithHandle() {
  try {
    const { file, handle } = await vm$.pickSessionFile()
    await applySelectedFile(file, handle)
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return
    noti$.push({
      type: 'error',
      service: 'session-file',
      title: 'Failed to pick session file',
      detail: error instanceof Error ? error.message : 'Unknown error',
    })
  }
}

props.dialog.onConfirm(async () => {
  if (!canConfirm.value) return

  if (mode.value === 'save') {
    const progressId = noti$.push({
      type: 'progress',
      service: 'session-file',
      title: 'Saving session file',
      detail: 'Saving the current session.',
      progress: Number.POSITIVE_INFINITY,
    })

    try {
      const exportedFilename = await vm$.exportSessionFile({
        encryptionMode: usePassword.value ? 'password' : 'plain',
        password: usePassword.value ? password.value : undefined,
        filename: filename.value,
        overwrite: overwriteExistingFile.value,
      })
      noti$.push({
        type: 'success',
        service: 'session-file',
        title: 'Session file saved',
        detail: exportedFilename,
      })
    } catch (error) {
      noti$.push({
        type: 'error',
        service: 'session-file',
        title: 'Failed to save session file',
        detail: error instanceof Error ? error.message : 'Unknown error',
      })
    } finally {
      noti$.remove(progressId)
    }

    return
  }

  const file = selectedFile.value
  if (file == null) return

  const progressId = noti$.push({
    type: 'progress',
    service: 'session-file',
    title: 'Loading session file',
    detail: file.name,
    progress: Number.POSITIVE_INFINITY,
  })

  try {
    await vm$.importSessionFile(file, {
      password: fileNeedsPassword.value ? password.value : undefined,
      fileHandle: selectedFileHandle.value,
    })
    noti$.push({
      type: 'success',
      service: 'session-file',
      title: 'Session file loaded',
      detail: file.name,
    })
  } catch (error) {
    noti$.push({
      type: 'error',
      service: 'session-file',
      title: 'Failed to load session file',
      detail: error instanceof Error ? error.message : 'Unknown error',
    })
  } finally {
    noti$.remove(progressId)
  }
})
</script>

<template>
  <Dialog
    :dialog="dialog"
    :title="mode === 'save' ? 'Save Session File' : 'Load Session File'"
  >
    <div class="p-4 flex flex-col gap-4 min-w-[420px]">
      <template v-if="mode === 'save'">
        <label
          v-if="vm$.supportsSessionFileOverwrite"
          class="flex items-center gap-2 text-sm font-semibold"
        >
          <input
            v-model="overwriteExistingFile"
            type="checkbox"
          />
          <span>
            Overwrite current file
            <span class="font-normal text-black/70">
              ({{ vm$.sessionFileName }})
            </span>
          </span>
        </label>
        <label class="flex flex-col gap-1 text-sm font-semibold">
          File name
          <input
            v-model="filename"
            type="text"
            class="rounded border border-black/30 bg-white px-3 py-2 font-normal"
            placeholder="vora_session_YYYYMMDD_HHMMSS.vora"
            :disabled="overwriteExistingFile"
          />
        </label>
      </template>

      <template v-else>
        <template v-if="vm$.supportsSessionFileFilePicker">
          <button
            type="button"
            class="rounded border border-black/30 bg-white px-3 py-2 text-sm font-semibold text-left cursor-pointer hover:bg-black/5"
            @click="pickSessionFileWithHandle"
          >
            Choose session file with browser file access
          </button>
        </template>
        <template v-else>
          <label class="flex flex-col gap-1 text-sm font-semibold">
            Session file
            <input
              type="file"
              accept=".vora"
              class="rounded border border-black/30 bg-white px-3 py-2 font-normal file:mr-3 file:rounded file:border-0 file:bg-black/10 file:px-3 file:py-1"
              @change="handleFileChange"
            />
          </label>
        </template>
        <p
          v-if="selectedFile"
          class="text-xs text-black/70"
        >
          Selected: {{ selectedFile.name }}
        </p>

        <template v-if="selectedFile && detectedFileMode !== null">
          <div
            v-if="fileNeedsPassword"
            class="rounded border border-yellow-400/60 bg-yellow-50 px-3 py-2 text-sm text-yellow-900"
          >
            This file is password-protected. Please enter the password below.
          </div>
          <p
            v-else-if="detectedFileMode === 'app_key' && hasDefaultEncryptionKey"
            class="text-xs text-black/70 leading-5"
          >
            This file is encrypted with the app default key and will be loaded automatically.
          </p>
          <p
            v-else-if="detectedFileMode === 'plain'"
            class="text-xs text-black/70 leading-5"
          >
            This file is not encrypted and will be loaded directly.
          </p>
        </template>

        <label
          v-if="fileNeedsPassword"
          class="flex flex-col gap-1 text-sm font-semibold"
        >
          Password
          <input
            v-model="password"
            type="password"
            class="rounded border border-black/30 bg-white px-3 py-2 font-normal"
            placeholder="Enter password"
          />
        </label>

        <div
          v-if="hasSessionToReplace"
          class="rounded border border-red-900/30 bg-red-100 px-3 py-2 text-sm text-red-900"
        >
          The currently loaded structures, session history, and visibility state
          will be replaced by the contents of the selected session file.
          If you need to keep the current work, save it first.
        </div>

        <label
          v-if="hasSessionToReplace"
          class="flex items-start gap-2 text-sm font-semibold"
        >
          <input
            v-model="overwriteConfirmed"
            type="checkbox"
            class="mt-1"
          />
          <span>
            I understand that the current session will be replaced.
          </span>
        </label>
      </template>

      <template v-if="mode === 'save'">
        <label class="flex items-center gap-2 text-sm font-semibold">
          <input
            v-model="usePassword"
            type="checkbox"
          />
          <span>Use password encryption</span>
        </label>

        <p
          v-if="!usePassword && hasDefaultEncryptionKey"
          class="text-xs text-black/70 leading-5"
        >
          Password is off, but this file will still be encrypted with the app default key from the environment.
        </p>

        <label
          v-if="usePassword"
          class="flex flex-col gap-1 text-sm font-semibold"
        >
          Password
          <input
            v-model="password"
            type="password"
            class="rounded border border-black/30 bg-white px-3 py-2 font-normal"
            placeholder="Enter password"
          />
        </label>
      </template>

      <p class="text-xs text-black/70 leading-5">
        <template v-if="mode === 'save'">
          <template v-if="overwriteExistingFile">
            Clicking Save will overwrite the currently linked session file.
          </template>
          <template v-else>
            No download or file save will start until you click Save.
          </template>
        </template>
        <template v-else>
          The current session will not change until you click Load.
        </template>
      </p>
    </div>

    <template #footer>
      <div class="flex items-center justify-end gap-2 px-3 py-2">
        <button
          type="button"
          class="rounded border border-black/30 bg-white px-3 py-1 text-sm cursor-pointer hover:bg-black/5"
          @click="dialog.close()"
        >
          Cancel
        </button>
        <button
          type="button"
          class="rounded border border-black/30 bg-black text-white px-3 py-1 text-sm cursor-pointer disabled:cursor-not-allowed disabled:bg-black/30"
          :disabled="!canConfirm"
          @click="dialog.confirm()"
        >
          {{ mode === 'save' ? 'Save' : 'Load' }}
        </button>
      </div>
    </template>
  </Dialog>
</template>
