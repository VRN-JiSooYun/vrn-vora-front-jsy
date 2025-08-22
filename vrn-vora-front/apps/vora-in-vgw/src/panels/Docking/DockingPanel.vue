<script setup lang="ts">
import { PanelBase } from '@vrn-vora-front/components-base'
import DockingMakeSection from './DockingMakeSection.vue'
import DockingMyJobSection from './DockingMyJobSection.vue'
</script>

<template>
  <PanelBase title="Docking">
    <DockingMakeSection />
    <DockingMyJobSection />
  </PanelBase>
</template>
