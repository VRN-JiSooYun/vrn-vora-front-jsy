<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="mdi"
      name="fit-to-screen-outline"
      title="Auto Fit"
    />
    <IconButton
      preset="toolbar"
      category="mdi"
      name="image-filter-center-focus"
      title="Focus"
    />
    <IconButton
      class="text-2xl"
      preset="toolbar"
      category="mdi"
      name="alpha-l"
      title="Next Ligand"
    />
  </ButtonGroup>
</template>
