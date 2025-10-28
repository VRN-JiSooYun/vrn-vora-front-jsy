<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
</script>

<template>
  <ButtonGroup>
    <div class="group relative">
      <IconButton
        preset="toolbar"
        category="codicon"
        name="circle-large-filled"
        title="Atom Display"
      />

      <div
        class="hidden group-hover:flex absolute left-0 top-full bg-[#7f6fd3] flex-col items-stretch"
      >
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
      </div>
    </div>
    <IconButton
      preset="toolbar"
      category="codicon"
      name="circle-large"
      title="Protein Structure Display"
    />
    <IconButton
      preset="toolbar"
      category="fluent"
      name="color-24-regular"
      title="Color"
    />
    <IconButton
      preset="toolbar"
      category="fluent"
      name="transparency-square-24-regular"
      title="Transparency"
    />
  </ButtonGroup>
</template>
