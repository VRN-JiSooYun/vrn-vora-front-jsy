<script setup lang="ts">
import { computed } from 'vue'
import { PanelBase, PanelSection } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../../stores/VoraMolstar'
import { getRows } from './StructureListItemMaker'
import StructureTreeSectionRow from './StructureTreeSectionRow.vue'
import StructureListSection from './StructureListSection.vue'
import { computedObservable } from '../../utils/rxjs'

const vm$ = useVoraMolstar()

const entries = computedObservable(vm$.vm!.managers.structure.changed, () =>
  vm$.vm!.managers.structure.entries.slice(),
)
const rows = computed(() => getRows(entries.value))
</script>

<template>
  <PanelBase title="Structure">
    <!-- <StructureListSection
      :vm="vm$.vm!"
      :entries="entries"
    /> -->

    <PanelSection title="tree">
      <StructureTreeSectionRow
        v-for="row in rows"
        :key="row.id"
        :vm="vm$.vm!"
        :row="row"
      />
    </PanelSection>
  </PanelBase>
</template>
