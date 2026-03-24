<script setup lang="ts">
import type { ResidueRow } from './TreeRowMaker'
import { CustomIcon } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../../../voramolstar/store'
import type { ProteinNucleicHiddenResidueKey } from '@vrn-vora-front/components-molstar'
import { computedObservable } from '../../../utils/composable/rxjs'

const props = defineProps<{ row: ResidueRow }>()
const vm$ = useVoraMolstar()
const vm = vm$.vm!

const visible = computedObservable(
  vm.managers.structure.changed,
  () => props.row.residue.visible,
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
    `트리 residue ${nextVisible ? '표시' : '숨김'}`,
    async () => {
      const residue = props.row.residue
      const chain = residue.chain
      const entity = chain.entity

      const structureManager = vm.managers.structure
      const residueKey = toHiddenResidueKey(residue)
      if (nextVisible) {
        structureManager.removeProteinNucleicTreeHiddenResidues([residueKey])
      } else {
        structureManager.addProteinNucleicTreeHiddenResidues([residueKey])
      }

      const isProteinOrNucleic =
        entity.type === 'protein' || entity.type === 'nucleic'
      if (isProteinOrNucleic) {
        if (nextVisible) {
          structureManager.removeProteinNucleicHiddenResidues([residueKey])
        } else {
          structureManager.addProteinNucleicHiddenResidues([residueKey])
        }
      }

      if (nextVisible) {
        const entityHidden = !!entity.component.cell?.state.isHidden
        const chainHidden = !!chain.component?.cell?.state.isHidden

        if (entityHidden) {
          entity.setSubtreeVisibility(true)
          for (const c of entity.chains.values()) {
            c.setSubtreeVisibility(c === chain)
          }
        } else if (chainHidden) {
          chain.setSubtreeVisibility(true)
        }

        if (entityHidden || chainHidden) {
          for (const r of chain.residues) {
            r.setSubtreeVisibility(r === residue)
          }
        } else {
          residue.setSubtreeVisibility(true)
        }
      } else {
        residue.setSubtreeVisibility(false)
      }

      if (isProteinOrNucleic) {
        await structureManager.reapplyProteinNucleicTransparency()
      }
      await structureManager.reapplyAtomRepresentations()
      await structureManager.reapplyLabels()
      vm.managers.structure.changed.next({ reason: 'ui' })
    },
    {
      modelRefs: [props.row.residue.model.model.ref],
      detail: `${props.row.residue.model.label} / ${props.row.residue.residue.chain}:${props.row.residue.residue.labelCompId} ${props.row.residue.residue.authSeqId}`,
    },
  )
}
</script>

<template>
  <div class="flex items-center w-full h-[22px]">
    <input
      type="checkbox"
      :checked="visible"
      @click.stop="void nextVisibility()"
    />

    <!-- 29px = input 13px + margin 68px  -->
    <div
      class="ml-[68px] pl-1 flex items-center w-[calc(100%-81px)] h-full gap-1"
      :class="{
        'bg-blue-500/60': row.residue.selection.state === 'all',
        'bg-blue-500/25': row.residue.selection.state === 'partial',
      }"
    >
      <CustomIcon
        name="residue"
        width="16px"
      />
      <span
        class="group-hover/row:underline truncate"
        :title="`Elements ${row.residue.elementCount}`"
      >
        {{
          `${row.residue.residue.chain}: ${row.residue.residue.labelCompId} ${row.residue.residue.authSeqId}`
        }}
      </span>
    </div>
  </div>
</template>
