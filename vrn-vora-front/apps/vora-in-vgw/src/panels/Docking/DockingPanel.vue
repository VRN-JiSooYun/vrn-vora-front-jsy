<script setup lang="ts">
import { useTemplateRef } from 'vue'
import { PanelBase } from '@vrn-vora-front/components-base'

import DockingMakeSection from './DockingMakeSection.vue'
import DockingJobsSection from './DockingJobsSection.vue'

const jobSection = useTemplateRef('jobsection')
</script>

<template>
  <PanelBase title="Docking">
    <DockingMakeSection @jobcreated="jobSection?.refetch()" />
    <DockingJobsSection ref="jobsection" />
  </PanelBase>
</template>
