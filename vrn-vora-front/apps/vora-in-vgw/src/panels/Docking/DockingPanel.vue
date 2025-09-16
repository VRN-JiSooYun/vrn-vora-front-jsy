<script setup lang="ts">
import { PanelBase } from '@vrn-vora-front/components-base'
import DockingMakeSection from './DockingMakeSection.vue'
import DockingJobSection from './DockingJobSection.vue'
</script>

<template>
  <PanelBase title="Docking">
    <DockingMakeSection />
    <DockingJobSection />
  </PanelBase>
</template>
