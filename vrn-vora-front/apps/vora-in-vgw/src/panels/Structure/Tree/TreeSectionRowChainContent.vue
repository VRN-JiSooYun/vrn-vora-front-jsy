<script setup lang="ts">
import type { ChainRow } from './TreeRowMaker'
import { computed } from 'vue'
import { IconifyIcon } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../../../voramolstar/store'
import type { ProteinNucleicHiddenResidueKey } from '@vrn-vora-front/components-molstar'

const props = defineProps<{ row: ChainRow }>()
const vm$ = useVoraMolstar()
const vm = vm$.vm!

const visible = computed(() => props.row.chain.visible)
type ProteinNucleicResidueLike = {
  model: { structure: { ref: string } }
  residue: { chain: string; authSeqId: number }
}

function toHiddenResidueKey(
  residue: ProteinNucleicResidueLike,
): ProteinNucleicHiddenResidueKey {
  return {
    structureRef: residue.model.structure.ref,
    chainId: residue.residue.chain,
    authSeqId: residue.residue.authSeqId,
  }
}

async function nextVisibility() {
  const nextVisible = visible.value !== true

  const structureManager = vm.managers.structure
  const residues = props.row.chain.residues.map(toHiddenResidueKey)
  if (nextVisible) {
    structureManager.removeChainHiddenResidues(residues)
  } else {
    structureManager.addChainHiddenResidues(residues)
  }

  const isProteinOrNucleic =
    props.row.chain.entity.type === 'protein' ||
    props.row.chain.entity.type === 'nucleic'

  const entityHidden = !!props.row.chain.entity.component.cell?.state.isHidden
  if (nextVisible && entityHidden) {
    props.row.chain.entity.setSubtreeVisibility(true)
    for (const chain of props.row.chain.entity.chains.values()) {
      chain.setSubtreeVisibility(chain === props.row.chain)
    }
  } else {
    props.row.chain.setSubtreeVisibility(nextVisible)
  }

  if (isProteinOrNucleic) {
    if (nextVisible) {
      structureManager.removeProteinNucleicTreeHiddenResidues(residues)
    } else {
      structureManager.addProteinNucleicTreeHiddenResidues(residues)
    }
    await structureManager.reapplyProteinNucleicTransparency()
  }
  await structureManager.reapplyAtomRepresentations()
  await structureManager.reapplyLabels()
}
</script>

<template>
  <div class="flex items-center w-full h-[22px]">
    <input
      type="checkbox"
      :checked="typeof visible === 'boolean' ? visible : undefined"
      :indeterminate="visible === 'indeterminate' ? true : undefined"
      @click.stop="nextVisibility"
    />

    <IconifyIcon
      collection="fluent"
      name="chevron-down-12-filled"
      class="ml-[36px] text-gray-900 hover:cursor-pointer transition-transform duration-500"
      :class="{
        'rotate-0': !row.isCollapsed,
        '-rotate-90': row.isCollapsed,
      }"
      @click.stop="row.chain.toggleCollapsed()"
    />

    <!-- 29px = input 13px + margin 36px + chevronicon 12px  -->
    <div
      class="pl-1 flex items-center w-[calc(100%-61px)] h-full gap-1"
      :class="{
        'bg-blue-500/60': row.chain.selection.state === 'all',
        'bg-blue-500/25': row.chain.selection.state === 'partial',
      }"
    >
      <IconifyIcon
        collection="mdi"
        name="link-variant"
        class="text-white mx-1"
      />
      <span
        class="group-hover/row:underline truncate"
        :title="`Residues ${row.chain.component.data?.atomicResidueCount} | Elements ${row.chain.component.data?.elementCount}`"
      >
        {{ `Chain ${row.chain.chain}` }}
      </span>
    </div>
  </div>
</template>
