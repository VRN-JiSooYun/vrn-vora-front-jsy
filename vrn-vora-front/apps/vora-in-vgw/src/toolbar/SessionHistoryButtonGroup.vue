<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { computed } from 'vue'
import { useVoraMolstar } from '../voramolstar/store'
import { useDialog } from '../dialog/useDialog'
import SessionFileDialog from './SessionFileDialog.vue'

const vm$ = useVoraMolstar()

const canUndo = computed(() => vm$.canUndoSessionHistory)
const canRedo = computed(() => vm$.canRedoSessionHistory)
const canSave = computed(() => vm$.includedModels.length > 0)
const sessionFileDialog = useDialog<'save' | 'load'>()

defineExpose({
  canSave,
  openSave: () => sessionFileDialog.reveal('save'),
})
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="string"
      name="Save"
      class="w-auto px-2 noto-sans-kr text-[12px] font-extrabold"
      title="Save session file"
      :disabled="!canSave"
      @click="sessionFileDialog.reveal('save')"
    />
    <IconButton
      preset="toolbar"
      category="string"
      name="Load"
      class="w-auto px-2 noto-sans-kr text-[12px] font-extrabold"
      title="Load session file"
      @click="sessionFileDialog.reveal('load')"
    />
    <IconButton
      preset="toolbar"
      category="codicon"
      name="chevron-left"
      title="Undo (Ctrl+Z)"
      :disabled="!canUndo"
      @click="vm$.undoSessionHistory()"
    />
    <IconButton
      preset="toolbar"
      category="codicon"
      name="chevron-right"
      title="Redo (Ctrl+Shift+Z)"
      :disabled="!canRedo"
      @click="vm$.redoSessionHistory()"
    />
  </ButtonGroup>

  <SessionFileDialog :dialog="sessionFileDialog" />
</template>
