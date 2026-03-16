<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'

const vm$ = useVoraMolstar()
const vm = vm$.vm!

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
    .filter((r) => !r.model.isResidueDeleted(r.residue))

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
    .filter((r) => !r.model.isResidueDeleted(r.residue))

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

function getLabelTargetDetail() {
  const targetModels = getTargetModelsForLabel()
  const scope = vm.managers.interaction.anySelection.value
    ? 'selected residues'
    : 'all visible models'

  if (targetModels.length === 0) return scope
  if (targetModels.length === 1) return `${targetModels[0]!.label} / ${scope}`
  return `${targetModels[0]!.label} +${targetModels.length - 1} more / ${scope}`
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
  await vm$.withSessionHistory('라벨 끄기', async () => {
    const residues = getResidues()

    const residuesByModel = new Map<
      (typeof vm$.includedModels)[number],
      (typeof residues)[number]['residue'][]
    >()
    for (const residue of residues) {
      const groupedResidues = residuesByModel.get(residue.model)
      if (groupedResidues == null) {
        residuesByModel.set(residue.model, [residue.residue])
      } else {
        groupedResidues.push(residue.residue)
      }
    }

    for (const [model, modelResidues] of residuesByModel.entries()) {
      await model.removeResiduesFromGroupedLabel(modelResidues)
    }
  }, {
    modelRefs: () => getTargetModelsForLabel().map((model) => model.model.ref),
    detail: getLabelTargetDetail,
  })
}

async function turnOnLabel(level: 'residue' | 'element') {
  await vm$.withSessionHistory(`라벨 ${level}`, async () => {
    const residues = getResidues()

    const residuesByModel = new Map<
      (typeof vm$.includedModels)[number],
      (typeof residues)[number]['residue'][]
    >()

    for (const residue of residues) {
      const groupedResidues = residuesByModel.get(residue.model)
      if (groupedResidues == null) {
        residuesByModel.set(residue.model, [residue.residue])
      } else {
        groupedResidues.push(residue.residue)
      }
    }

    for (const [model, modelResidues] of residuesByModel.entries()) {
      await model.addResiduesToGroupedLabel(level, modelResidues)
    }
  }, {
    modelRefs: () => getTargetModelsForLabel().map((model) => model.model.ref),
    detail: getLabelTargetDetail,
  })
}
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="string"
      name="Off"
      class="noto-sans-kr text-[13px] font-extrabold"
      title="Off"
      @click="turnOffLabel"
    />
    <IconButton
      preset="toolbar"
      category="bi"
      name="bookmark-fill"
      title="Label Level: Residue"
      class="relative"
      @click="turnOnLabel('residue')"
    >
      <div
        class="absolute left-0 right-0 z-1 w-full h-full flex items-center justify-center text-[12px] text-[#6659a9] font-bold"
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
      @click="turnOnLabel('element')"
    >
      <div
        class="absolute left-0 right-0 z-1 w-full h-full flex items-center justify-center text-[12px] text-[#6659a9] font-bold"
      >
        A
      </div>
    </IconButton>
  </ButtonGroup>
</template>
