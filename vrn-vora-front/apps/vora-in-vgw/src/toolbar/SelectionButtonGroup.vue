<script setup lang="ts">
import { ref } from 'vue'
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'

const state = ref(false)
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="mdi"
      name="transit-connection"
      title="Interact"
      :pressed="state"
      @click="state = !state"
    />
  </ButtonGroup>
</template>
