<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'

const vm$ = useVoraMolstar()
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="codicon"
      name="circle-large-filled"
      title="Off"
    />
    <IconButton
      preset="toolbar"
      category="codicon"
      name="circle-large-filled"
      title="Line"
    />
    <IconButton
      preset="toolbar"
      category="codicon"
      name="circle-large-filled"
      title="Stick"
    />
    <IconButton
      preset="toolbar"
      category="codicon"
      name="circle-large-filled"
      title="Ball and Stick"
    />
    <IconButton
      preset="toolbar"
      category="codicon"
      name="circle-large-filled"
      title="CPK"
    />
    <IconButton
      preset="toolbar"
      category="fluent"
      name="color-24-regular"
      title="Color"
    />
  </ButtonGroup>
</template>
