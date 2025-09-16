<script setup lang="ts">
import { useQuery } from '@pinia/colada'
import { IconButton, PanelSection } from '@vrn-vora-front/components-base'

// const query = useQuery({

// })
</script>

<template>
  <PanelSection
    title="My jobs"
    :minHeight="100"
    :initial="{ open: false }"
  >
    <template #buttons>
      <IconButton
        preset="section-header"
        category="codicon"
        name="refresh"
        title="Refresh"
      />
    </template>

    Server1: busy (10 tasks in queue)
    <br />
    Server2: idle (0 tasks in queue)
    <br />
    Server3: busy (5 tasks in queue)
  </PanelSection>
</template>
