<script setup lang="ts">
import { PanelSection } from '@vrn-vora-front/components-base'
</script>

<template>
  <PanelSection
    title="jobs"
    :titleBadge="0"
    :minHeight="100"
    :initial="{ open: false, height: 250 }"
  >
    <!-- :titleBadge="running.data.value?.rows.length ?? 0" -->
  </PanelSection>
</template>
