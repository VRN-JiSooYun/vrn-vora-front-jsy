<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'

const vm$ = useVoraMolstar()
const vm = vm$.vm!

// copied from AtomReprButtonGroup.vue
function getResidues() {
  return vm.managers.structure.getTargetResidues({
    scope: 'selected-or-all',
  })
}

type ResidueLike = {
  model: { structure: { ref: string } }
  chain: { entity: { component: { ref: string } } }
  residue: { chain: string; authSeqId: number }
}

type LabelReprResidueKey = {
  entityRef: string
  structureRef: string
  chainId: string
  authSeqId: number
}

function toResidueReprKey(residue: ResidueLike): LabelReprResidueKey {
  // Key format matches manager-side overlay state maps.
  return {
    entityRef: residue.chain.entity.component.ref,
    structureRef: residue.model.structure.ref,
    chainId: residue.residue.chain,
    authSeqId: residue.residue.authSeqId,
  }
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

async function turnOffLabel() {
  await vm$.withSessionHistory(
    '라벨 끄기',
    async () => {
      const residues = getResidues()
      if (residues.length === 0) return

      const structureManager = vm.managers.structure
      // Remove both label levels, then rebuild overlays from full state.
      structureManager.removeLabels(residues.map(toResidueReprKey))
      await structureManager.reapplyLabels()
    },
    {
      modelRefs: () =>
        getTargetModelsForLabel().map((model) => model.model.ref),
      detail: getLabelTargetDetail,
    },
  )
}

async function turnOnResidueLabel() {
  await vm$.withSessionHistory(
    '라벨 residue',
    async () => {
      const residues = getResidues()
      if (residues.length === 0) return

      const structureManager = vm.managers.structure
      // Add residue label targets, then rebuild overlays from full state.
      structureManager.addResidueLabels(residues.map(toResidueReprKey))
      await structureManager.reapplyLabels()
    },
    {
      modelRefs: () =>
        getTargetModelsForLabel().map((model) => model.model.ref),
      detail: getLabelTargetDetail,
    },
  )
}

async function turnOnAtomLabel() {
  await vm$.withSessionHistory(
    '라벨 atom',
    async () => {
      const residues = getResidues()
      if (residues.length === 0) return

      const structureManager = vm.managers.structure
      // Add atom label targets, then rebuild overlays from full state.
      structureManager.addAtomLabels(residues.map(toResidueReprKey))
      await structureManager.reapplyLabels()
    },
    {
      modelRefs: () =>
        getTargetModelsForLabel().map((model) => model.model.ref),
      detail: getLabelTargetDetail,
    },
  )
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
      @click="turnOnResidueLabel()"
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
      @click="turnOnAtomLabel()"
    >
      <div
        class="absolute left-0 right-0 z-1 w-full h-full flex items-center justify-center text-[12px] text-[#6659a9] font-bold"
      >
        A
      </div>
    </IconButton>
  </ButtonGroup>
</template>
