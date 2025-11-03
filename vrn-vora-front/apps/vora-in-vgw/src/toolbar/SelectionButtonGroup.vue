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
      category="custom"
      name="all"
      title="Select All"
      class="*:scale-[60%]"
      :disabled="true"
    />
    <IconButton
      preset="toolbar"
      category="mdi"
      name="alpha-p"
      class="*:scale-200"
      title="Select All Proteins"
      :disabled="true"
    />
    <IconButton
      preset="toolbar"
      category="mdi"
      name="alpha-l"
      title="Select All Ligands"
      class="*:scale-200"
      :disabled="true"
    />
    <IconButton
      preset="toolbar"
      category="mdi"
      name="alpha-i"
      title="Select All Ions"
      class="*:scale-200"
      :disabled="true"
    />
    <IconButton
      preset="toolbar"
      category="mdi"
      name="alpha-s"
      title="Select All Waters"
      class="*:scale-200"
      :disabled="true"
    />
    <div class="group relative">
      <IconButton
        preset="toolbar"
        category="string"
        name="4Å"
        class="text-[14px] font-bold baseline"
        title="4Å"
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
          class="text-[14px] font-bold baseline"
          :title="`Select Resides Around ${n}Å`"
          :disabled="!anySelection"
          @click="vm$.vm?.managers.interaction.selectSurroundingResidues(n)"
        />
      </div>
    </div>
    <IconButton
      preset="toolbar"
      category="custom"
      name="invert"
      class="px-1 w-[44px]"
      title="Select Invert"
      :disabled="!anySelection"
    />
  </ButtonGroup>
</template>
