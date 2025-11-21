<script setup lang="ts">
import { computed } from 'vue'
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

// scrollIntoView when hovering
const containerHeight = computed(() => {
  if (!layout$.layout.topPanel.open) return '0px'

  switch (proteinsPerChain.value.length) {
    case 0:
    case 1:
      return `calc(2em * 1 + 12px)`
    case 2:
      return `calc(2em * 2 + 12px)`
    default:
      return `calc(2em * 3 + 12px)`
  }
})

let lastClickedSelected: { proteinRef: string; index: number } | null = null

function handleSelectionClick(protein: VoraProteinChain, index: number) {
  const part = protein.sequence.at(index)
  if (part == null || part.missing) return

  vm.managers.interaction.selectOnly(part.residue.component)

  lastClickedSelected = { proteinRef: protein.component.ref, index }
}

function handleSelectionCtrlClick(protein: VoraProteinChain, index: number) {
  const part = protein.sequence.at(index)
  if (part == null || part.missing) return

  vm.managers.interaction.selectToggle(part.residue.component)

  lastClickedSelected = { proteinRef: protein.component.ref, index }
}

function handleSelectionShiftClick(protein: VoraProteinChain, index: number) {
  if (lastClickedSelected == null) {
    handleSelectionClick(protein, index)
    return
  }

  const part = protein.sequence.at(index)
  if (part == null || part.missing) return

  const lastPart = proteinsPerChain.value
    .find((p) => p.component.ref === lastClickedSelected!.proteinRef)
    ?.sequence.at(lastClickedSelected!.index)

  if (lastPart == null || lastPart.missing || part == null) {
    handleSelectionClick(protein, index)
    return
  }

  if (lastPart.residue.component.ref === part.residue.component.ref) {
    // range in same protein chain
    const [start, end] = [lastClickedSelected.index, index].sort(
      (a, b) => a - b,
    ) as [number, number]

    const remappedBase = protein.component.data!

    const loci = protein.sequence
      .slice(start, end + 1)
      .filter((p) => p.missing === false)
      .reduce((acc, cur) => {
        const curLoci = StructureElement.Loci.all(cur.residue.component.data!)
        const remapped = StructureElement.Loci.remap(curLoci, remappedBase)
        return StructureElement.Loci.union(acc, remapped)
      }, StructureElement.Loci.none(remappedBase))

    vm.managers.interaction.select(loci)
  } else {
    // range across different protein chains
    const lastPartProteinIndex = proteinsPerChain.value.findIndex(
      (p) => p.component.ref === lastClickedSelected!.proteinRef,
    )
    const partProteinIndex = proteinsPerChain.value.findIndex(
      (p) => p.component.ref === protein.component.ref,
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

    proteinsPerChain.value
      .slice(start.proteinIndex, end.proteinIndex + 1)
      .forEach((p, i, arr) => {
        const remapBase = p.component.data!
        switch (i) {
          case 0:
            // first protein chain
            const startRange = p.sequence
              .slice(start.residueIndex)
              .filter((part) => part.missing === false)
              .reduce((acc, cur) => {
                const curLoci = StructureElement.Loci.all(
                  cur.residue.component.data!,
                )
                const remapped = StructureElement.Loci.remap(curLoci, remapBase)
                return StructureElement.Loci.union(acc, remapped)
              }, StructureElement.Loci.none(remapBase))

            vm.managers.interaction.select(startRange)

            break
          case arr.length - 1:
            // last protein chain
            const lastRange = p.sequence
              .slice(0, end.residueIndex + 1)
              .filter((part) => part.missing === false)
              .reduce((acc, cur) => {
                const curLoci = StructureElement.Loci.all(
                  cur.residue.component.data!,
                )
                const remapped = StructureElement.Loci.remap(curLoci, remapBase)
                return StructureElement.Loci.union(acc, remapped)
              }, StructureElement.Loci.none(remapBase))

            vm.managers.interaction.select(lastRange)
            break
          // middle protein chains
          default:
            vm.managers.interaction.select(p.component)
            break
        }
      })
  }

  lastClickedSelected = { proteinRef: protein.component.ref, index }
}

function handleSelectionDblClick(
  event: PointerEvent,
  protein: VoraProteinChain,
  index: number,
) {
  const part = protein.sequence.at(index)
  if (part == null || part.missing) return

  // logic copied from TreeSection.vue
  vm.managers.camera.focusObject({
    targets: [
      {
        targetRef: part.residue.component.ref,
      },
    ],
    // default value for focusObject
    durationMs: 250,
  })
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
    class="panel shrink-0 bg-[#283136] text-white google-sans-code leading-none text-[1em] grid grid-cols-[80px_auto] auto-rows-max gap-0 w-full overflow-auto transition-all duration-300"
    :style="{
      height: containerHeight,
    }"
  >
    <SequencePanelRow
      v-for="protein in proteinsPerChain"
      :key="protein.component.ref"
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
  }
  &::-webkit-scrollbar-button {
    display: none;
  }
}
</style>
