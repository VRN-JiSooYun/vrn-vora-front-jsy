<script setup lang="ts">
import type { ModelRow } from './TreeRowMaker'
import { IconifyIcon } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../../../voramolstar/store'
import type { ProteinNucleicHiddenResidueKey } from '@vrn-vora-front/components-molstar'
import { computedObservable } from '../../../utils/composable/rxjs'

const props = defineProps<{ row: ModelRow }>()
const vm$ = useVoraMolstar()
const vm = vm$.vm!

const visible = computedObservable(
  vm.managers.structure.changed,
  () => props.row.model.structureVisible,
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
  const nextVisible = !(
    visible.value === true || visible.value === 'indeterminate'
  )
  await vm$.withSessionHistory(
    `트리 모델 ${nextVisible ? '표시' : '숨김'}`,
    async () => {
      props.row.model.setSubtreeVisibility(nextVisible)

      const structureManager = vm.managers.structure
      const allResidues: ProteinNucleicHiddenResidueKey[] = []
      for (const entity of props.row.model.allEntities) {
        for (const chain of entity.chains.values()) {
          for (const residue of chain.residues)
            allResidues.push(toHiddenResidueKey(residue))
        }
      }

      if (nextVisible) {
        structureManager.removeChainHiddenResidues(allResidues)
      } else {
        structureManager.addChainHiddenResidues(allResidues)
      }

      if (nextVisible) {
        structureManager.removeProteinNucleicTreeHiddenResidues(allResidues)
      } else {
        structureManager.addProteinNucleicTreeHiddenResidues(allResidues)
      }

      const proteinNucleicResidues: ProteinNucleicHiddenResidueKey[] = []
      for (const entity of [props.row.model.protein, props.row.model.nucleic]) {
        for (const chain of entity.chains.values()) {
          for (const residue of chain.residues) {
            proteinNucleicResidues.push(toHiddenResidueKey(residue))
          }
        }
      }

      if (nextVisible) {
        structureManager.removeProteinNucleicHiddenResidues(
          proteinNucleicResidues,
        )
      } else {
        structureManager.addProteinNucleicHiddenResidues(proteinNucleicResidues)
      }
      await structureManager.reapplyProteinNucleicTransparency()
      await structureManager.reapplyAtomRepresentations()
      await structureManager.reapplyLabels()
      vm.managers.structure.changed.next({ reason: 'ui' })
    },
    {
      modelRefs: [props.row.model.model.ref],
      detail: props.row.model.label,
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
      class="ml-[4px] text-gray-900 hover:cursor-pointer transition-transform duration-500"
      :class="{
        'rotate-0': !row.isCollapsed,
        '-rotate-90': row.isCollapsed,
      }"
      @click.stop="row.model.toggleCollapsed()"
    />

    <!-- 29px = input 13px + margin 4px + chevronicon 12px  -->
    <div
      class="pl-1 flex items-center w-[calc(100%-29px)] h-full gap-1"
      :class="{
        'bg-blue-500/60': row.model.selection.state === 'all',
        'bg-blue-500/25': row.model.selection.state === 'partial',
      }"
    >
      <IconifyIcon
        collection="bi"
        name="box"
        class="text-white"
      />

      <div class="group-hover/row:underline font-bold truncate">
        {{ row.model.label }}
      </div>
    </div>
  </div>
</template>
