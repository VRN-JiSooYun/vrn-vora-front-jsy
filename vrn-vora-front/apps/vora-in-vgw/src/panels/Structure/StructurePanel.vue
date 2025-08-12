<script setup lang="ts">
import { PanelBase, PanelSection } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../../stores/VoraMolstar'
import { shallowRef, onBeforeUnmount, computed } from 'vue'
import type { VoraStructureEntry } from '@vrn-vora-front/components-molstar'
import StructureListSectionRow from './StructureListSectionRow.vue'
import { getRows } from './StructureListItemMaker'
import StructureTreeSectionRow from './StructureTreeSectionRow.vue'

const vm$ = useVoraMolstar()

const entries = shallowRef<VoraStructureEntry[]>(
  vm$.vm!.managers.structure.entries,
)
const rows = computed(() => getRows(entries.value))

const changed$ = vm$.vm!.managers.structure.changed.subscribe(() => {
  entries.value = vm$.vm!.managers.structure.entries.slice()
})

onBeforeUnmount(() => {
  changed$.unsubscribe()
})
</script>

<template>
  <PanelBase title="Structure">
    <PanelSection title="list">
      <StructureListSectionRow
        v-for="entry in entries"
        :key="entry.data.obj!.id"
        :vm="vm$.vm!"
        :entry="entry"
      />
    </PanelSection>

    <PanelSection title="tree">
      <StructureTreeSectionRow
        v-for="row in rows"
        :key="row.id"
        :row="row"
      />
    </PanelSection>
  </PanelBase>
</template>
