<script setup lang="ts">
import { useTemplateRef } from 'vue'
import { PanelBase } from '@vrn-vora-front/components-base'

import DockingMakeSection from './DockingMakeSection.vue'
import DockingJobsSection from './DockingJobsSection.vue'

const jobSection = useTemplateRef('jobsection')
const makeSection = useTemplateRef('makesection')
</script>

<template>
  <PanelBase title="Docking">
    <DockingMakeSection
      ref="makesection"
      @jobcreated="jobSection?.refetch()"
    />
    <DockingJobsSection
      ref="jobsection"
      :setMakeForm="makeSection?.setForm"
    />
  </PanelBase>
</template>
