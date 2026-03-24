<script setup lang="ts">
import type { ChainRow } from './TreeRowMaker'
import { computed } from 'vue'
import { IconifyIcon } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../../../voramolstar/store'
import type { ProteinNucleicHiddenResidueKey } from '@vrn-vora-front/components-molstar'
import { computedObservable } from '../../../utils/composable/rxjs'

const props = defineProps<{ row: ChainRow }>()
const vm$ = useVoraMolstar()
const vm = vm$.vm!

const visible = computedObservable(
  vm.managers.structure.changed,
  () => props.row.chain.visible,
)
const residueCount = computed(() => props.row.chain.residues.length)
const elementCount = computed(() =>
  props.row.chain.residues.reduce(
    (sum, residue) => sum + residue.elementCount,
    0,
  ),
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
    `트리 체인 ${nextVisible ? '표시' : '숨김'}`,
    async () => {
      const nextVisible = !(
        visible.value === true || visible.value === 'indeterminate'
      )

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

      const entityHidden =
        !!props.row.chain.entity.component.cell?.state.isHidden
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
      modelRefs: [props.row.chain.model.model.ref],
      detail: `${props.row.chain.model.label} / chain ${props.row.chain.chain}`,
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
        :title="`Residues ${residueCount} | Elements ${elementCount}`"
      >
        {{ `Chain ${row.chain.chain}` }}
      </span>
    </div>
  </div>
</template>
