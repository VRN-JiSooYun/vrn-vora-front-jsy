<script setup lang="ts">
import { computed, watch } from 'vue'
import { useLayoutStore } from '../../layout/store'
import { useVoraMolstar } from '../../voramolstar/store'
import SequencePanelRow from './SequencePanelRow.vue'
import type { VoraProteinChain } from '@vrn-vora-front/components-molstar'
import { StructureElement } from 'molstar/lib/mol-model/structure'

const layout$ = useLayoutStore()
const vm$ = useVoraMolstar()
const vm = vm$.vm!

const proteinsPerChain = computed(() => {
  return vm$.entries
    .filter((e) => e.format === 'pdb' || e.format === 'mmcif')
    .flatMap((e) => e.models)
    .filter((m) => m.modelVisible)
    .flatMap((m) => m.protein.chains.values().toArray())
})

watch(
  () => proteinsPerChain.value.length,
  (length, prevLength) => {
    const rowHeight = 16 * 2 // 1em to px in sequence panel
    if (length > prevLength) {
      const contentHeight = length * rowHeight + 14
      if (layout$.layout.topPanel.height < contentHeight) {
        layout$.layout.topPanel.height = Math.min(contentHeight, 300)
      }
    }
  },
)

type ProteinChainSelectionAnchor = { chainKey: string; index: number }
let lastClickedSelected: ProteinChainSelectionAnchor | null = null

function getProteinChainKey(protein: VoraProteinChain) {
  return `chain:${protein.model.structure.ref}:${protein.entity.type}:${protein.chain}`
}

function handleSelectionClick(protein: VoraProteinChain, index: number) {
  const part = protein.sequence.at(index)
  if (part == null || part.missing) return

  const loci = part.residue.toLoci()
  if (loci == null) return

  vm.managers.interaction.selectOnly(loci)

  lastClickedSelected = { chainKey: getProteinChainKey(protein), index }
}

function handleSelectionCtrlClick(protein: VoraProteinChain, index: number) {
  const part = protein.sequence.at(index)
  if (part == null || part.missing) return

  const loci = part.residue.toLoci()
  if (loci == null) return

  vm.managers.interaction.selectToggle(loci)

  lastClickedSelected = { chainKey: getProteinChainKey(protein), index }
}

function handleSelectionShiftClick(protein: VoraProteinChain, index: number) {
  if (lastClickedSelected == null) {
    handleSelectionClick(protein, index)
    return
  }

  const part = protein.sequence.at(index)
  if (part == null || part.missing) return

  const lastPart = proteinsPerChain.value
    .find((p) => getProteinChainKey(p) === lastClickedSelected!.chainKey)
    ?.sequence.at(lastClickedSelected!.index)

  if (lastPart == null || lastPart.missing || part == null) {
    handleSelectionClick(protein, index)
    return
  }

  if (
    lastPart.residue.model.structure.ref === part.residue.model.structure.ref &&
    lastPart.labelAsymId === part.labelAsymId
  ) {
    // range in same protein chain
    const [start, end] = [lastClickedSelected.index, index].sort(
      (a, b) => a - b,
    ) as [number, number]

    const remappedBase = protein.model.structure.data!

    const loci = protein.sequence
      .slice(start, end + 1)
      .filter((p) => p.missing === false)
      .reduce((acc, cur) => {
        const curLoci = cur.residue.toLoci(remappedBase)
        if (curLoci == null) return acc
        const remapped = StructureElement.Loci.remap(curLoci, remappedBase)
        return StructureElement.Loci.union(acc, remapped)
      }, StructureElement.Loci.none(remappedBase))

    vm.managers.interaction.select(loci)
  } else {
    // range across different protein chains
    const lastPartProteinIndex = proteinsPerChain.value.findIndex(
      (p) => getProteinChainKey(p) === lastClickedSelected!.chainKey,
    )
    const partProteinIndex = proteinsPerChain.value.findIndex(
      (p) => getProteinChainKey(p) === getProteinChainKey(protein),
    )

    const start = {
      proteinIndex:
        partProteinIndex < lastPartProteinIndex
          ? partProteinIndex
          : lastPartProteinIndex,
      residueIndex:
        partProteinIndex < lastPartProteinIndex
          ? index
          : lastClickedSelected.index,
    } as const

    const end = {
      proteinIndex:
        partProteinIndex > lastPartProteinIndex
          ? partProteinIndex
          : lastPartProteinIndex,
      residueIndex:
        partProteinIndex > lastPartProteinIndex
          ? index
          : lastClickedSelected.index,
    } as const

    const rangeParts: Array<{
      structure: any
      residue?: any
      chain?: VoraProteinChain
    }> = []

    proteinsPerChain.value
      .slice(start.proteinIndex, end.proteinIndex + 1)
      .forEach((p, i, arr) => {
        const structure = p.model.structure
        switch (i) {
          case 0:
            p.sequence
              .slice(start.residueIndex)
              .filter((part) => part.missing === false)
              .forEach((part) =>
                rangeParts.push({
                  structure,
                  residue: part.residue,
                }),
              )
            break

          case arr.length - 1:
            p.sequence
              .slice(0, end.residueIndex + 1)
              .filter((part) => part.missing === false)
              .forEach((part) =>
                rangeParts.push({
                  structure,
                  residue: part.residue,
                }),
              )
            break

          default:
            rangeParts.push({ structure, chain: p })
            break
        }
      })

    const groupedByStructure = new Map<
      string,
      Array<(typeof rangeParts)[number]>
    >()
    for (const part of rangeParts) {
      const key = part.structure.ref
      const group = groupedByStructure.get(key)
      if (group) group.push(part)
      else groupedByStructure.set(key, [part])
    }

    groupedByStructure.forEach((parts) => {
      const remapBase = parts.at(0)!.structure.data!
      const emptyLoci = StructureElement.Loci.none(remapBase)

      const loci = parts.reduce((acc, cur) => {
        const curLoci =
          cur.residue != null
            ? cur.residue.toLoci(remapBase)
            : cur.chain != null
              ? cur.chain.toLoci(remapBase)
              : undefined
        if (curLoci == null) return acc
        const remapped = StructureElement.Loci.remap(curLoci, remapBase)
        return StructureElement.Loci.union(acc, remapped)
      }, emptyLoci)

      vm.managers.interaction.select(loci)
    })
  }

  lastClickedSelected = { chainKey: getProteinChainKey(protein), index }
}

function handleSelectionDblClick(
  event: PointerEvent,
  protein: VoraProteinChain,
  index: number,
) {
  const part = protein.sequence.at(index)
  if (part == null || part.missing) return

  // logic copied from TreeSection.vue
  const focusLoci = part.residue.toLoci()
  if (focusLoci != null) {
    vm.managers.camera.focusLoci(focusLoci, {
      durationMs: 250,
    })
  }
  setTimeout(() => {
    vm.managers.setting.setClipping()
  }, 260)

  switch (true) {
    case event.ctrlKey && event.shiftKey:
      return
    case event.ctrlKey:
      handleSelectionCtrlClick(protein, index)
      break
    case event.shiftKey:
      handleSelectionShiftClick(protein, index)
      break
    default:
      handleSelectionClick(protein, index)
      break
  }
}
</script>

<template>
  <div
    class="panel shrink-0 bg-[#283136] text-white google-sans-code leading-none text-[1em] grid grid-cols-[80px_auto] auto-rows-max gap-0 w-full h-full overflow-auto"
  >
    <SequencePanelRow
      v-for="protein in proteinsPerChain"
      :key="getProteinChainKey(protein)"
      :vm="vm"
      :protein="protein"
      @selectiondblclick="
        (event, index) => handleSelectionDblClick(event, protein, index)
      "
      @selectionclick="(index) => handleSelectionClick(protein, index)"
      @selectionctrlclick="(index) => handleSelectionCtrlClick(protein, index)"
      @selectionshiftclick="
        (index) => handleSelectionShiftClick(protein, index)
      "
    />

    <div
      v-if="proteinsPerChain.length === 0"
      class="col-span-2 w-full h-[calc(2em+14px)] flex justify-center items-center text-white"
    >
      No Protein Chain
    </div>
  </div>
</template>

<style scoped>
.panel {
  &::-webkit-scrollbar {
    background-color: transparent;
    height: 10px;
    width: 10px;
  }
  &:hover::-webkit-scrollbar {
    height: 10px;
    width: 10px;
  }
  &::-webkit-scrollbar-corner {
    background-color: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background-color: rgba(255, 255, 255, 0.8);
    border-radius: 3px;
  }
  &::-webkit-scrollbar-button {
    display: none;
  }
}
</style>
