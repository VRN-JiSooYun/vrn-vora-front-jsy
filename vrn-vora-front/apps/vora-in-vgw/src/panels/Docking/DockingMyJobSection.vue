<script setup lang="ts">
import { PanelSection } from '@vrn-vora-front/components-base'
</script>

<template>
  <PanelSection
    title="My jobs"
    :minHeight="100"
    :initial="{ open: false }"
  >
    Server1: busy (10 tasks in queue)
    <br />
    Server2: idle (0 tasks in queue)
    <br />
    Server3: busy (5 tasks in queue)
  </PanelSection>
</template>
