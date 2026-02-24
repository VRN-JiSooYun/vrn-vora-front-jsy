<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'

const vm$ = useVoraMolstar()
const vm = vm$.vm!
const modelResidueLabelRefs = new Set<string>()
const modelAtomLabelRefs = new Set<string>()

// copied from AtomReprButtonGroup.vue
function getResidues() {
  const allResidues = vm$.includedModels // included only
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

function getSelectedResidues() {
  const allResidues = vm$.includedModels // included only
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
    : []
}

function getTargetModelsForLabel() {
  const models = vm$.includedModels

  return vm.managers.interaction.anySelection.value
    ? models.filter((m) => m.selection.state !== 'none')
    : models
}

async function ensureResidueComponents(
  residues: ReturnType<typeof getResidues>,
  batchSize = 8,
) {
  for (let i = 0; i < residues.length; i += batchSize) {
    const batch = residues.slice(i, i + batchSize)
    await Promise.all(batch.map((residue) => residue.ensureComponent()))
  }
}

async function turnOffLabel() {
  const residues = getSelectedResidues()
  if (residues.length === 0) {
    const models = getTargetModelsForLabel()
    if (models.length === 0) return

    console.log('turn off residue label for all models')
    await vm.managers.camera.updateOnPaused((update) => {
      for (const model of models) {
        model.offRepr('vora-label-chain')
        model.offRepr('vora-label-residue')
        model.offRepr('vora-label-element')
      }
    })
  } else {
    await ensureResidueComponents(residues)

    for (const r of residues) {
      r.offRepr('vora-label-chain')
      r.offRepr('vora-label-residue')
      r.offRepr('vora-label-element')
    }
  }
}

async function turnOnResidueLabel() {
  const residues = getSelectedResidues()
  if (residues.length === 0) {
    const models = getTargetModelsForLabel()
    if (models.length === 0) return

    console.log('turn on residue label for all models')
    await vm.managers.camera.updateOnPaused((update) => {
      for (const model of models) {
        console.log(model.exportName)
        model.buildLabelRepr(update, 'residue')
      }
    })
  } else {
    await ensureResidueComponents(residues)

    await vm.managers.camera.updateOnPaused((update) => {
      for (const r of residues) {
        r.buildLabelRepr(update, 'residue')
      }
    })
  }
}

async function turnOnAtomLabel() {
  const residues = getSelectedResidues()
  if (residues.length === 0) {
    const models = getTargetModelsForLabel()
    if (models.length === 0) return

    await vm.managers.camera.updateOnPaused((update) => {
      for (const model of models) {
        console.log(model.exportName)
        model.buildLabelRepr(update, 'element')
      }
    })
  } else {
    await ensureResidueComponents(residues)

    await vm.managers.camera.updateOnPaused((update) => {
      for (const r of residues) {
        r.buildLabelRepr(update, 'element')
      }
    })
  }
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
      category="bi"
      name="bookmark-fill"
      title="Label Level: Residue"
      class="relative"
      @click="turnOnResidueLabel"
    >
      <div
        class="absolute left-0 right-0 z-1 w-full h-full flex items-center justify-center pl-px text-sm text-[#6659a9] font-bold"
      >
        R
      </div>
    </IconButton>
    <IconButton
      preset="toolbar"
      category="bi"
      name="bookmark-fill"
      title="Label Level: Atom"
      class="relative"
      @click="turnOnAtomLabel"
    >
      <div
        class="absolute left-0 right-0 z-1 w-full h-full flex items-center justify-center pl-px text-sm text-[#6659a9] font-bold"
      >
        A
      </div>
    </IconButton>
  </ButtonGroup>
</template>
