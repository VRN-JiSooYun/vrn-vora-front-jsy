<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import { computedObservable } from '../utils/composable/rxjs'
import { isEmptyLoci } from 'molstar/lib/mol-model/loci'
import { StructureElement } from 'molstar/lib/mol-model/structure'

const vm$ = useVoraMolstar()
const anySelection = computedObservable(
  vm$.vm!.managers.interaction.selectionChanged,
  () => vm$.vm!.managers.interaction.anySelection,
)

function getVoraModelsIncluded() {
  return vm$
    .vm!.managers.structure.entries.flatMap((e) => e.models)
    .filter((m) => m.modelVisible)
}

function selectAllIncludes() {
  for (const model of getVoraModelsIncluded()) {
    vm$.vm!.managers.interaction.select(model.structure)
  }
}
function selectAllIncludesProteins(event: PointerEvent) {
  if (!event.ctrlKey) vm$.vm!.managers.interaction.clearSelections()

  for (const protein of getVoraModelsIncluded().map((m) => m.protein)) {
    vm$.vm!.managers.interaction.select(protein.component)
  }
}
function selectAllIncludesLigands(event: PointerEvent) {
  if (!event.ctrlKey) vm$.vm!.managers.interaction.clearSelections()

  for (const ligand of getVoraModelsIncluded().map((m) => m.ligand)) {
    vm$.vm!.managers.interaction.select(ligand.component)
  }
}
function selectAllIncludesNucleic(event: PointerEvent) {
  if (!event.ctrlKey) vm$.vm!.managers.interaction.clearSelections()

  for (const nucleic of getVoraModelsIncluded().map((m) => m.nucleic)) {
    vm$.vm!.managers.interaction.select(nucleic.component)
  }
}

function selectAllIncludesIons(event: PointerEvent) {
  if (!event.ctrlKey) vm$.vm!.managers.interaction.clearSelections()

  for (const ion of getVoraModelsIncluded().map((m) => m.ion)) {
    vm$.vm!.managers.interaction.select(ion.component)
  }
}
function selectAllIncludesWaters(event: PointerEvent) {
  if (!event.ctrlKey) vm$.vm!.managers.interaction.clearSelections()

  for (const water of getVoraModelsIncluded().map((m) => m.water)) {
    vm$.vm!.managers.interaction.select(water.component)
  }
}

function selectInvertFromAllIncludes() {
  const inverteds = getVoraModelsIncluded().map((model) => {
    const structure = model.structure.data!
    const loci = vm$.vm!.plugin.managers.structure.selection.getLoci(structure)
    const allLoci = StructureElement.Loci.all(structure)
    return isEmptyLoci(loci)
      ? allLoci
      : StructureElement.Loci.subtract(allLoci, loci)
  })

  vm$.vm!.managers.interaction.clearSelections()

  for (const loci of inverteds) {
    vm$.vm!.plugin.managers.interactivity.lociSelects.select({ loci })
  }
}
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="string"
      name="All"
      title="Select All"
      class="noto-sans-kr text-[14px] font-extrabold"
      @click="selectAllIncludes"
    />
    <IconButton
      preset="toolbar"
      category="string"
      name="P"
      class="noto-sans-kr text-[16px] font-extrabold"
      title="Select All Proteins"
      @click="selectAllIncludesProteins"
    />
    <IconButton
      preset="toolbar"
      category="string"
      name="L"
      class="noto-sans-kr text-[16px] font-extrabold"
      title="Select All Ligands"
      @click="selectAllIncludesLigands"
    />
    <IconButton
      preset="toolbar"
      category="string"
      name="N"
      class="noto-sans-kr text-[16px] font-extrabold"
      title="Select All Nucleic Acids"
      @click="selectAllIncludesNucleic"
    />
    <IconButton
      preset="toolbar"
      category="string"
      name="I"
      class="noto-sans-kr text-[16px] font-extrabold"
      title="Select All Ions"
      @click="selectAllIncludesIons"
    />
    <IconButton
      preset="toolbar"
      category="string"
      name="S"
      class="noto-sans-kr text-[16px] font-extrabold"
      title="Select All Waters"
      @click="selectAllIncludesWaters"
    />
    <div class="group relative">
      <IconButton
        preset="toolbar"
        category="string"
        name=""
        class="noto-sans-kr"
        title="Select Resides Around 4Å"
        :disabled="!anySelection"
        @click="vm$.vm?.managers.interaction.selectSurroundingResidues(4)"
      >
        <span>
          <span class="text-[16px] font-extrabold mr-px">4</span>
          <span class="text-xs font-light">Å</span>
        </span>
      </IconButton>

      <div
        class="hidden group-hover:flex absolute left-0 top-full bg-[#7f6fd3] flex-col items-stretch"
      >
        <IconButton
          v-for="n in 10"
          :key="n"
          preset="toolbar"
          category="string"
          name=""
          class="noto-sans-kr justify-end px-1.5"
          :title="`Select Resides Around ${n}Å`"
          :disabled="!anySelection"
          @click="vm$.vm?.managers.interaction.selectSurroundingResidues(n)"
        >
          <span>
            <span class="text-[14px] font-extrabold mr-px">{{ n }}</span>
            <span class="text-[10px] font-light">Å</span>
          </span>
        </IconButton>
      </div>
    </div>
    <IconButton
      preset="toolbar"
      category="string"
      name="Invert"
      class="w-auto px-1 noto-sans-kr text-[14px] font-extrabold"
      title="Select Invert"
      :disabled="!anySelection"
      @click="selectInvertFromAllIncludes"
    />
  </ButtonGroup>
</template>
