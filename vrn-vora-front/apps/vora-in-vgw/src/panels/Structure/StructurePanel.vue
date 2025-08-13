<script setup lang="ts">
import { PanelBase, PanelSection } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../../stores/VoraMolstar'
import { shallowRef, onBeforeUnmount, computed } from 'vue'
import type { VoraStructureEntry } from '@vrn-vora-front/components-molstar'
import { getRows } from './StructureListItemMaker'
import StructureTreeSectionRow from './StructureTreeSectionRow.vue'
import StructureListSection from './StructureListSection.vue'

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
    <StructureListSection
      :vm="vm$.vm!"
      :entries="entries"
    />

    <PanelSection title="tree">
      <StructureTreeSectionRow
        v-for="row in rows"
        :key="row.id"
        :row="row"
      />
    </PanelSection>
  </PanelBase>
</template>
