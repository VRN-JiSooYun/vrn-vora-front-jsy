<script setup lang="ts">
import type { EntityRow } from './TreeRowMaker'
import { computed } from 'vue'
import { CustomIcon, IconifyIcon } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../../../voramolstar/store'
import type { ProteinNucleicHiddenResidueKey } from '@vrn-vora-front/components-molstar'
import { computedObservable } from '../../../utils/composable/rxjs'

const props = defineProps<{ row: EntityRow }>()
const vm$ = useVoraMolstar()
const vm = vm$.vm!

const entityModelRef = computed(
  () => props.row.entity.chains.values().next().value?.model.model.ref,
)
const entityModelLabel = computed(
  () => props.row.entity.chains.values().next().value?.model.label,
)

const icon = computed(() => {
  switch (props.row.entity.type) {
    case 'protein':
      return ['custom', 'protein'] as const
    case 'nucleic':
      return ['mdi', 'dna'] as const
    case 'ligand':
      return ['custom', 'ligand'] as const
    case 'lipid':
      return ['mdi', 'gradient-vertical'] as const
    case 'ion':
      return ['mdi', 'atom-variant'] as const
    case 'water':
    default:
      return ['bi', 'droplet-fill'] as const
  }
})

const visible = computedObservable(
  vm.managers.structure.changed,
  () => props.row.entity.visible,
)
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

  await vm$.withSessionHistory(
    `트리 엔티티 ${nextVisible ? '표시' : '숨김'}`,
    async () => {
      props.row.entity.setSubtreeVisibility(nextVisible)

      const residues: ProteinNucleicHiddenResidueKey[] = []
      for (const chain of props.row.entity.chains.values()) {
        for (const residue of chain.residues)
          residues.push(toHiddenResidueKey(residue))
      }

      const structureManager = vm.managers.structure
      if (nextVisible) {
        structureManager.removeChainHiddenResidues(residues)
      } else {
        structureManager.addChainHiddenResidues(residues)
      }

      if (nextVisible) {
        structureManager.removeProteinNucleicTreeHiddenResidues(residues)
      } else {
        structureManager.addProteinNucleicTreeHiddenResidues(residues)
      }

      const isProteinOrNucleic =
        props.row.entity.type === 'protein' ||
        props.row.entity.type === 'nucleic'
      if (isProteinOrNucleic) {
        if (nextVisible) {
          structureManager.removeProteinNucleicHiddenResidues(residues)
        } else {
          structureManager.addProteinNucleicHiddenResidues(residues)
        }
        await structureManager.reapplyProteinNucleicTransparency()
      }

      await structureManager.reapplyAtomRepresentations()
      await structureManager.reapplyLabels()
      vm.managers.structure.changed.next({ reason: 'ui' })
    },
    {
      modelRefs:
        entityModelRef.value == null ? undefined : [entityModelRef.value],
      detail: `${entityModelLabel.value ?? 'Unknown Model'} / ${props.row.entity.type}`,
    },
  )
}

function handleVisibilityClick() {
  switch (visible.value) {
    case 'indeterminate':
    case true:
      void nextVisibility()
      break

    default:
      void nextVisibility()
      break
  }
}
</script>

<template>
  <div class="flex items-center w-full h-[22px]">
    <input
      type="checkbox"
      :checked="typeof visible === 'boolean' ? visible : undefined"
      :indeterminate="visible === 'indeterminate' ? true : undefined"
      @click.stop="handleVisibilityClick"
    />

    <IconifyIcon
      collection="fluent"
      name="chevron-down-12-filled"
      class="ml-[20px] text-gray-900 hover:cursor-pointer transition-transform duration-500"
      :class="{
        'rotate-0': !row.isCollapsed,
        '-rotate-90': row.isCollapsed,
      }"
      @click.stop="row.entity.toggleCollapsed()"
    />

    <!-- 29px = input 13px + margin 20px + chevronicon 12px  -->
    <div
      class="pl-1 flex items-center w-[calc(100%-45px)] h-full gap-1"
      :class="{
        'bg-blue-500/60': row.entity.selection.state === 'all',
        'bg-blue-500/25': row.entity.selection.state === 'partial',
      }"
    >
      <CustomIcon
        v-if="icon[0] === 'custom'"
        :name="icon[1]"
        class="w-[14px]"
      />

      <IconifyIcon
        v-else
        :collection="icon[0]"
        :name="icon[1]"
        class="w-[14px] text-white"
      />

      <span
        class="group-hover/row:underline font-bold truncate"
        :title="`Chain: ${row.entity.chains.keys().toArray().sort().join(', ')}`"
      >
        {{ row.entity.component.cell?.obj?.label }}
      </span>
    </div>
  </div>
</template>
