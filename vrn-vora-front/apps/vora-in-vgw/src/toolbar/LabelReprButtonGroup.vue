<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'

const vm$ = useVoraMolstar()
const vm = vm$.vm!

// copied from AtomReprButtonGroup.vue
function getResidues() {
  const allResidues = vm.managers.structure.entries
    .flatMap((e) => e.models)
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

  return vm.managers.interaction.anySelection.value
    ? allResidues.filter((r) => r.selection.state !== 'none')
    : allResidues
}

function turnOffLabel() {
  const residues = getResidues()
  if (residues.length === 0) return

  for (const r of residues) {
    r.offRepr('vora-label-chain')
    r.offRepr('vora-label-residue')
    r.offRepr('vora-label-element')
  }
}

function turnOnResidueLabel() {
  const residues = getResidues()
  if (residues.length === 0) return

  vm.managers.camera.updateOnPaused((update) => {
    for (const r of residues) {
      r.buildLabelRepr(update, 'residue')
    }
  })
}

function turnOnElementLabel() {
  const residues = getResidues()
  if (residues.length === 0) return

  vm.managers.camera.updateOnPaused((update) => {
    for (const r of residues) {
      r.buildLabelRepr(update, 'element')
    }
  })
}
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="string"
      name="Off"
      class="noto-sans-kr text-[14px] font-extrabold"
      title="Off"
      @click="turnOffLabel"
    />
    <IconButton
      preset="toolbar"
      category="custom"
      name="residue"
      class="*:scale-[60%]"
      title="Label Level: Residue"
      @click="turnOnResidueLabel"
    />
    <IconButton
      preset="toolbar"
      category="mdi"
      name="atom"
      title="Label Level: Element"
      @click="turnOnElementLabel"
    />
  </ButtonGroup>
</template>
