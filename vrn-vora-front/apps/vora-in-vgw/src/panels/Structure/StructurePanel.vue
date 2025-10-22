<script setup lang="ts">
import { PanelBase } from '@vrn-vora-front/components-base'
import ListSection from './List/ListSection.vue'
import TreeSection from './Tree/TreeSection.vue'
</script>

<template>
  <PanelBase title="Structure">
    <ListSection />
    <TreeSection />
  </PanelBase>
</template>
