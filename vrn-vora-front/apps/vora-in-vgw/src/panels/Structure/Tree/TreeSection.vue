<script setup lang="ts">
import { computed } from 'vue'
import { getTreeRows } from './TreeRowMaker'
import { PanelSection } from '@vrn-vora-front/components-base'
import TreeSectionRow from './TreeSectionRow.vue'
import type {
  VoraMolstar,
  VoraStructureEntry,
} from '@vrn-vora-front/components-molstar'

const props = defineProps<{
  vm: VoraMolstar
  entries: VoraStructureEntry[]
}>()

const rows = computed(() => getTreeRows(props.entries))
</script>

<template>
  <PanelSection title="tree">
    <TreeSectionRow
      v-for="row in rows"
      :key="row.id"
      :vm="vm"
      :row="row"
    />
  </PanelSection>
</template>
