<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { computed } from 'vue'
import { useVoraMolstar } from '../voramolstar/store'

const vm$ = useVoraMolstar()

const canUndo = computed(() => vm$.canUndoSessionHistory)
const canRedo = computed(() => vm$.canRedoSessionHistory)
</script>

<template>
  <ButtonGroup>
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
</template>
