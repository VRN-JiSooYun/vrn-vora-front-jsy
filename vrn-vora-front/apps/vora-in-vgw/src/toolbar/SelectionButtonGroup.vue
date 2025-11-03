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
      category="string"
      name="All"
      title="Select All"
      class="noto-sans-kr text-[14px] font-extrabold"
      :disabled="true"
    />
    <IconButton
      preset="toolbar"
      category="string"
      name="P"
      class="noto-sans-kr text-[16px] font-extrabold"
      title="Select All Proteins"
      :disabled="true"
    />
    <IconButton
      preset="toolbar"
      category="string"
      name="L"
      class="noto-sans-kr text-[16px] font-extrabold"
      title="Select All Ligands"
      :disabled="true"
    />
    <IconButton
      preset="toolbar"
      category="string"
      name="I"
      class="noto-sans-kr text-[16px] font-extrabold"
      title="Select All Ions"
      :disabled="true"
    />
    <IconButton
      preset="toolbar"
      category="string"
      name="S"
      class="noto-sans-kr text-[16px] font-extrabold"
      title="Select All Waters"
      :disabled="true"
    />
    <div class="group relative">
      <IconButton
        preset="toolbar"
        category="string"
        name="4Å"
        class="noto-sans-kr text-[16px] font-extrabold"
        title="Select Resides Around 4Å"
        :disabled="!anySelection"
      />

      <div
        class="hidden group-hover:flex absolute left-0 top-full bg-[#7f6fd3] flex-col items-stretch"
      >
        <IconButton
          v-for="n in 10"
          :key="n"
          preset="toolbar"
          category="string"
          :name="`${n}Å`"
          class="noto-sans-kr text-[14px] font-extrabold"
          :title="`Select Resides Around ${n}Å`"
          :disabled="!anySelection"
          @click="vm$.vm?.managers.interaction.selectSurroundingResidues(n)"
        />
      </div>
    </div>
    <IconButton
      preset="toolbar"
      category="string"
      name="Invert"
      class="w-auto px-1 noto-sans-kr text-[14px] font-extrabold"
      title="Select Invert"
      :disabled="!anySelection"
    />
  </ButtonGroup>
</template>
