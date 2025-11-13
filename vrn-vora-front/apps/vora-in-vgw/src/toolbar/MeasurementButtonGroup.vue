<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="mdi"
      name="map-marker-distance"
      title="Measure distance between 2 entities"
      disabled
    />
    <IconButton
      preset="toolbar"
      category="mdi"
      name="angle-acute"
      title="Measure angle between 3 entities"
      disabled
    />
    <IconButton
      preset="toolbar"
      category="mdi"
      name="triangle-wave"
      title="Measure dihedral angle between entities"
      disabled
    />
  </ButtonGroup>
</template>
