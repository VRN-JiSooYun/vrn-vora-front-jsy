<script setup lang="ts">
import { PanelBase } from '@vrn-vora-front/components-base'
import ListSection from './List/ListSection.vue'
import TreeSection from './Tree/TreeSection.vue'
import { useVoraMolstar } from '../../voramolstar/store'
import { computedObservable } from '../../utils/composable/rxjs'

const vm$ = useVoraMolstar()

const entries = computedObservable(vm$.vm!.managers.structure.changed, () =>
  vm$.vm!.managers.structure.entries.slice(),
)
</script>

<template>
  <PanelBase title="Structure">
    <ListSection :entries="entries" />
    <TreeSection
      :vm="vm$.vm!"
      :entries="entries"
    />
  </PanelBase>
</template>
