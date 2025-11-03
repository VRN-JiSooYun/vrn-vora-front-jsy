<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'

const vm$ = useVoraMolstar()
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="string"
      name="Off"
      class="noto-sans-kr text-[14px] font-extrabold"
      title="Off"
      :disabled="true"
    />
    <IconButton
      preset="toolbar"
      category="custom"
      name="atomLine"
      class="*:scale-[65%]"
      title="Line"
      :disabled="true"
    />
    <IconButton
      preset="toolbar"
      category="custom"
      name="atomStick"
      class="*:scale-[65%]"
      title="Stick"
      :disabled="true"
    />
    <IconButton
      preset="toolbar"
      category="custom"
      name="atomBallAndStick"
      class="*:scale-[65%]"
      title="Ball and Stick"
      :disabled="true"
    />
    <IconButton
      preset="toolbar"
      category="custom"
      name="atomCPK"
      class="*:scale-[65%]"
      title="CPK"
      :disabled="true"
    />
    <IconButton
      preset="toolbar"
      category="fluent"
      name="color-24-filled"
      title="Color"
      class="text-[22px]"
      :disabled="true"
    />
  </ButtonGroup>
</template>
