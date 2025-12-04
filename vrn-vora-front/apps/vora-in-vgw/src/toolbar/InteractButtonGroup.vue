<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import { Structure, StructureElement } from 'molstar/lib/mol-model/structure'

const vm$ = useVoraMolstar()

const vm = vm$.vm!

function handleInteraction() {
  if (vm.managers.interaction.anySelection.value) {
    handleSelectedInteractions()
  } else {
    handleAllLigandsInteractions()
  }
}

// called on no selection
async function handleAllLigandsInteractions() {
  const ins = vm.managers.structure.entries
    .flatMap((e) => e.models)
    .filter((m) => m.modelVisible) // included only
    .map((m) => {
      const ligand = m.ligand.component?.data

      if (ligand) {
        const ligandLoci = StructureElement.Loci.remap(
          Structure.toStructureElementLoci(ligand),
          m.structure.data!,
        )

        const allLoci = Structure.toStructureElementLoci(m.structure.data!)
        const othersLoci = StructureElement.Loci.subtract(allLoci, ligandLoci)

        return {
          ligandLoci,
          othersLoci,
        }
      } else {
        const ligandLoci = null
        const othersLoci = Structure.toStructureElementLoci(m.structure.data!)

        return {
          ligandLoci,
          othersLoci,
        }
      }
    })

  const ligandLocis = ins.map((i) => i.ligandLoci).filter((l) => l != null)
  const othersLocis = ins.map((i) => i.othersLoci)

  for (const ligandLoci of ligandLocis) {
    await vm.managers.structure.interaction.createNonCovalentInteractions(
      ligandLoci,
      othersLocis,
    )
  }
}

// called on selected residues
async function handleSelectedInteractions() {
  const includes = vm.managers.structure.entries
    .flatMap((e) => e.models)
    .filter((m) => m.modelVisible) // included only

  const selecteds: StructureElement.Loci[] = []
  const others: StructureElement.Loci[] = []

  for (const inc of includes) {
    if (inc.selection.state !== 'none') {
      const entry = vm.plugin.managers.structure.selection.entries.get(
        inc.structure.ref,
      )
      if (entry == null) continue

      const selectedLoci = StructureElement.Loci.remap(
        entry.selection,
        inc.structure.data!,
      )

      const allLoci = Structure.toStructureElementLoci(inc.structure.data!)
      const othersLoci = StructureElement.Loci.subtract(allLoci, selectedLoci)

      selecteds.push(selectedLoci)
      others.push(othersLoci)
    } else {
      const allLoci = Structure.toStructureElementLoci(inc.structure.data!)
      others.push(allLoci)
    }
  }

  for (const selected of selecteds) {
    await vm.managers.structure.interaction.createNonCovalentInteractions(
      selected,
      others,
    )
  }

  vm.managers.interaction.clearSelections()
}
</script>

<template>
  <ButtonGroup>
    <div class="group relative">
      <IconButton
        preset="toolbar"
        category="string"
        name="Interact"
        class="w-auto px-1 noto-sans-kr text-[14px] font-extrabold"
        title="Select Interacting Residues"
        @click="handleInteraction"
      />
      <div
        class="hidden group-hover:z-1 group-hover:flex absolute left-0 top-full w-full bg-[#7f6fd3] flex-col items-stretch"
      >
        <IconButton
          preset="toolbar"
          category="string"
          name="CLEAR"
          class="w-auto px-1 noto-sans-kr text-[14px] font-extrabold"
          title="Select Interacting Residues"
          @click="vm.managers.structure.interaction.clearInteractions()"
        />
      </div>
    </div>
  </ButtonGroup>
</template>
