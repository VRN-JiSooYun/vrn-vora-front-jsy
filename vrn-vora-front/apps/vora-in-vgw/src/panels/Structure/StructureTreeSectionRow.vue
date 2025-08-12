<script setup lang="ts">
import type { Row } from './StructureListItemMaker'
import StructureTreeSectionEntryRow from './StructureTreeSectionEntryRow.vue'
import StructureTreeSectionEntityRow from './StructureTreeSectionEntityRow.vue'
import StructureTreeSectionChainRow from './StructureTreeSectionChainRow.vue'
import StructureTreeSectionResidueRow from './StructureTreeSectionResidueRow.vue'
import StructureTreeSectionAtomRow from './StructureTreeSectionAtomRow.vue'

defineProps<{ row: Row }>()
</script>

<template>
  <StructureTreeSectionEntryRow
    v-if="row.type === 'entry'"
    :row="row"
  />
  <StructureTreeSectionEntityRow
    v-else-if="row.type === 'entity'"
    :row="row"
  />
  <StructureTreeSectionChainRow
    v-else-if="row.type === 'chain'"
    :row="row"
  />
  <StructureTreeSectionResidueRow
    v-else-if="row.type === 'residue'"
    :row="row"
  />
  <StructureTreeSectionAtomRow
    v-else-if="row.type === 'atom'"
    :row="row"
  />
</template>
