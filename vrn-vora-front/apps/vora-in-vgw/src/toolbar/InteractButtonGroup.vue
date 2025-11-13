<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'

const vm$ = useVoraMolstar()

/**
 * copied from AtomReprButtonGroup.vue
 */
function getResidues() {
  const allResidues = vm$
    .vm!.managers.structure.entries.flatMap((e) => e.models)
    .filter((m) => m.modelVisible) // included only
    .flatMap((m) => [
      ...m.protein.chains.values().toArray(),
      ...m.nucleic.chains.values().toArray(),
      ...m.ligand.chains.values().toArray(),
      ...m.lipid.chains.values().toArray(),
      ...m.ion.chains.values().toArray(),
      ...m.water.chains.values().toArray(),
    ])
    .flatMap((c) => c.residues.values().toArray())

  return vm$.vm!.managers.interaction.anySelection.value
    ? allResidues.filter((r) => r.selection.state !== 'none')
    : allResidues
}

/**
 * copied from AtomReprButtonGroup.vue
 */
function turnOnStick(
  thickness: 'very-thin' | 'thin' | 'medium' | 'thick' | 'very-thick',
) {
  const residues = getResidues()
  if (residues.length === 0) return

  return vm$.vm!.managers.camera.updateOnPaused((update) => {
    for (const r of residues) {
      r.buildStickRepr(update, thickness)
    }
  })
}

function interact() {
  if (vm$.vm?.managers.interaction.anySelection.value === false) {
    vm$.vm?.managers.structure.entries
      .flatMap((e) => e.models)
      .map((m) => m.ligand)
      .forEach((ligand) =>
        vm$.vm?.managers.interaction.select(ligand.component),
      )
  }

  vm$.vm?.managers.interaction.selectSurroundingResidues(4)

  requestAnimationFrame(() => {
    turnOnStick('very-thin')?.then(() => {
      vm$.vm?.managers.interaction.clearSelections()
    })
  })
}
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="string"
      name="Interact"
      class="w-auto px-1 noto-sans-kr text-[14px] font-extrabold"
      title="Select Interacting Residues"
      @click="interact"
    />

    <!-- <IconButton
      preset="toolbar"
      category="mdi"
      name="google-circles-extended"
      title="View interaction"
      disabled
    />
    <IconButton
      preset="toolbar"
      category="mdi"
      name="eraser-variant"
      title="Clear interaction"
      disabled
    /> -->
  </ButtonGroup>
</template>
