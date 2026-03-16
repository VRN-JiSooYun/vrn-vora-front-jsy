<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import type { ResidueReprKey } from '@vrn-vora-front/components-molstar'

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

  return vm.managers.interaction.anySelection.value
    ? allResidues.filter((r) => r.selection.state !== 'none')
    : allResidues
}

type ResidueLike = {
  model: { structure: { ref: string } }
  chain: { entity: { component: { ref: string } } }
  residue: { chain: string; authSeqId: number }
}

type LabelReprResidueKey = ResidueReprKey & {
  entityRef: string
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

async function turnOffLabel() {
  const residues = getResidues()
  if (residues.length === 0) return

  const structureManager = vm.managers.structure
  // Remove both label levels, then rebuild overlays from full state.
  structureManager.removeLabels(residues.map(toResidueReprKey))
  await structureManager.reapplyLabels()
}

async function turnOnResidueLabel() {
  const residues = getResidues()
  if (residues.length === 0) return

  const structureManager = vm.managers.structure
  // Add residue label targets, then rebuild overlays from full state.
  structureManager.addResidueLabels(residues.map(toResidueReprKey))
  await structureManager.reapplyLabels()
}

async function turnOnAtomLabel() {
  const residues = getResidues()
  if (residues.length === 0) return

  const structureManager = vm.managers.structure
  // Add atom label targets, then rebuild overlays from full state.
  structureManager.addAtomLabels(residues.map(toResidueReprKey))
  await structureManager.reapplyLabels()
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
