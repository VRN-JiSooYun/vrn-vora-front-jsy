<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import { computedObservable } from '../utils/composable/rxjs'

const vm$ = useVoraMolstar()
const anySelection = computedObservable(
  vm$.vm!.managers.interaction.selectionChanged,
  () => vm$.vm!.managers.interaction.anySelection,
)
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="mdi"
      name="transit-connection"
      title="Select All"
      :disabled="!anySelection"
      @click="vm$.vm?.managers.interaction.selectSurroundingResidues(4)"
    />
    <IconButton
      preset="toolbar"
      category="mdi"
      name="transit-connection"
      title="Select All Proteins"
      :disabled="!anySelection"
      @click="vm$.vm?.managers.interaction.selectSurroundingResidues(4)"
    />
    <IconButton
      preset="toolbar"
      category="mdi"
      name="transit-connection"
      title="Select All Ligands"
      :disabled="!anySelection"
      @click="vm$.vm?.managers.interaction.selectSurroundingResidues(4)"
    />
    <IconButton
      preset="toolbar"
      category="mdi"
      name="transit-connection"
      title="Select All Is"
      :disabled="!anySelection"
      @click="vm$.vm?.managers.interaction.selectSurroundingResidues(4)"
    />
    <IconButton
      preset="toolbar"
      category="mdi"
      name="transit-connection"
      title="Select All Ss"
      :disabled="!anySelection"
      @click="vm$.vm?.managers.interaction.selectSurroundingResidues(4)"
    />
    <div class="group relative">
      <IconButton
        preset="toolbar"
        category="mdi"
        name="numeric-4"
        class="text-2xl"
        title="4"
        :disabled="!anySelection"
        @click="vm$.vm?.managers.interaction.selectSurroundingResidues(4)"
      />

      <div
        class="hidden group-hover:flex absolute left-0 top-full bg-[#7f6fd3] flex-col items-stretch *:text-2xl"
      >
        <IconButton
          v-for="n in 10"
          :key="n"
          preset="toolbar"
          category="mdi"
          :name="`numeric-${n}`"
          :title="`Select Resides Around ${n}Å`"
          :disabled="!anySelection"
          @click="vm$.vm?.managers.interaction.selectSurroundingResidues(n)"
        />
      </div>
    </div>
    <IconButton
      preset="toolbar"
      category="mdi"
      name="transit-connection"
      title="Select Invert"
      :disabled="!anySelection"
      @click="vm$.vm?.managers.interaction.selectSurroundingResidues(4)"
    />
  </ButtonGroup>
</template>
