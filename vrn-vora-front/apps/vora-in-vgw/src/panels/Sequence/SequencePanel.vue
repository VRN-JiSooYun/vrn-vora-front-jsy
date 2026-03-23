<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useEventListener } from '@vueuse/core'
import { useLayoutStore } from '../../layout/store'
import { useVoraMolstar } from '../../voramolstar/store'
import SequencePanelRow from './SequencePanelRow.vue'
import type { VoraProteinChain } from '@vrn-vora-front/components-molstar'
import { StructureElement, Unit } from 'molstar/lib/mol-model/structure'
import { OrderedSet } from 'molstar/lib/mol-data/int'
import type { UnitIndex } from 'molstar/lib/mol-model/structure/structure/element/util'
import { DefaultLayout } from '@vrn-vora-front/components-base'

const layout$ = useLayoutStore()
const vm$ = useVoraMolstar()
const vm = vm$.vm!
const initialTopPanelHeight = DefaultLayout.topPanel.height

const proteinsPerChain = computed(() => {
  return vm$.entries
    .filter((e) => e.format === 'pdb' || e.format === 'mmcif')
    .flatMap((e) => e.models)
    .filter((m) => m.modelVisible)
    .flatMap((m) => m.protein.chains.values().toArray())
    .filter((chain) => !chain.model.isChainDeleted(chain.chain))
    .filter((chain) =>
      chain.residues.some(
        (residue) => !chain.model.isResidueDeleted(residue.residue),
      ),
    )
})

const LARGE_SEQUENCE_RESIDUE_THRESHOLD = 50000
const allowLargeSequenceRender = ref(false)

const totalResidueCount = computed(() =>
  proteinsPerChain.value.reduce(
    (sum, chain) => sum + (chain.residueCount ?? chain.residues.length),
    0,
  ),
)

const sequenceRenderLimited = computed(
  () =>
    !allowLargeSequenceRender.value &&
    totalResidueCount.value > LARGE_SEQUENCE_RESIDUE_THRESHOLD,
)

const visibleProteinsPerChain = computed(() =>
  sequenceRenderLimited.value ? [] : proteinsPerChain.value,
)

const panelRef = ref<HTMLDivElement>()
const panelScrollTop = ref(0)
const panelViewportHeight = ref(0)
const SEQUENCE_ROW_HEIGHT_PX = 32
const SEQUENCE_VIRTUAL_OVERSCAN = 8
const SEQUENCE_VIRTUAL_ROW_THRESHOLD = 120

const sequenceVirtualized = computed(
  () =>
    !sequenceRenderLimited.value &&
    visibleProteinsPerChain.value.length > SEQUENCE_VIRTUAL_ROW_THRESHOLD,
)

function refreshPanelViewportHeight() {
  panelViewportHeight.value = panelRef.value?.clientHeight ?? 0
}

function handlePanelScroll() {
  panelScrollTop.value = panelRef.value?.scrollTop ?? 0
}

onMounted(() => {
  refreshPanelViewportHeight()
})

useEventListener(window, 'resize', () => {
  refreshPanelViewportHeight()
})

const virtualStartIndex = computed(() => {
  if (!sequenceVirtualized.value) return 0
  return Math.max(
    0,
    Math.floor(panelScrollTop.value / SEQUENCE_ROW_HEIGHT_PX) -
      SEQUENCE_VIRTUAL_OVERSCAN,
  )
})

const virtualVisibleCount = computed(() => {
  if (!sequenceVirtualized.value) return visibleProteinsPerChain.value.length
  const viewportRows = Math.ceil(
    panelViewportHeight.value / SEQUENCE_ROW_HEIGHT_PX,
  )
  return viewportRows + SEQUENCE_VIRTUAL_OVERSCAN * 2
})

const virtualEndIndex = computed(() => {
  if (!sequenceVirtualized.value) return visibleProteinsPerChain.value.length
  return Math.min(
    visibleProteinsPerChain.value.length,
    virtualStartIndex.value + virtualVisibleCount.value,
  )
})

const virtualProteinsPerChain = computed(() =>
  visibleProteinsPerChain.value.slice(
    virtualStartIndex.value,
    virtualEndIndex.value,
  ),
)

const virtualTopSpacerHeight = computed(() =>
  sequenceVirtualized.value
    ? virtualStartIndex.value * SEQUENCE_ROW_HEIGHT_PX
    : 0,
)

const virtualBottomSpacerHeight = computed(() =>
  sequenceVirtualized.value
    ? (visibleProteinsPerChain.value.length - virtualEndIndex.value) *
      SEQUENCE_ROW_HEIGHT_PX
    : 0,
)

watch(
  () => proteinsPerChain.value.length,
  (length, prevLength) => {
    const rowHeight = 16 * 2 // 1em to px in sequence panel
    const contentHeight = length * rowHeight + 14

    if (length === 0) {
      layout$.layout.topPanel.height = initialTopPanelHeight
      return
    }

    if (length > prevLength) {
      if (layout$.layout.topPanel.height < contentHeight) {
        layout$.layout.topPanel.height = Math.min(contentHeight, 300)
      }
    } else if (length < prevLength) {
      if (layout$.layout.topPanel.height > contentHeight) {
        layout$.layout.topPanel.height = contentHeight
      }
    }
  },
)

let lastClickedSelected: { proteinRef: string; index: number } | null = null

async function yieldSequenceSelection() {
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => resolve())
  })
}

async function ensureResidues(
  residues: { ensureComponent: () => Promise<unknown> }[],
  batchSize = 4,
) {
  for (let i = 0; i < residues.length; i += batchSize) {
    const batch = residues.slice(i, i + batchSize)
    await Promise.all(batch.map((residue) => residue.ensureComponent()))
    await yieldSequenceSelection()
  }
}

type ResidueRangeSelectionPart = {
  residue: {
    model: {
      structure: {
        ref: string
        data:
          | (typeof vm)['managers']['structure']['entries'][number]['models'][number]['structure']['data']
          | undefined
      }
    }
    residue: { elements: Int32Array }
  }
}

function buildResidueRangeLoci(
  residues: (
    | ResidueRangeSelectionPart
    | ({
        structure: {
          ref: string
          data: ResidueRangeSelectionPart['residue']['model']['structure']['data']
        }
      } & ResidueRangeSelectionPart)
  )[],
) {
  const grouped = Map.groupBy(residues, (item) =>
    'structure' in item ? item.structure.ref : item.residue.model.structure.ref,
  )
  return grouped.entries().flatMap(([, groupedResidues]) => {
    const structure = (() => {
      const first = groupedResidues[0]
      if (first == null) return undefined
      return 'structure' in first
        ? first.structure.data
        : first.residue.model.structure.data
    })()
    if (structure == null) return []

    const selectedElements = new Set<number>()
    for (const groupedResidue of groupedResidues) {
      for (const element of groupedResidue.residue.residue.elements) {
        selectedElements.add(element)
      }
    }

    const elementsPerUnit = [] as {
      unit: Unit
      indices: OrderedSet<UnitIndex>
    }[]

    for (const unit of structure.units) {
      const localIndices = [] as number[]
      for (let i = 0; i < unit.elements.length; i += 1) {
        const element = unit.elements[i]
        if (element != null && selectedElements.has(element)) {
          localIndices.push(i)
        }
      }
      if (localIndices.length === 0) continue
      elementsPerUnit.push({
        unit,
        indices: OrderedSet.ofSortedArray(
          Int32Array.from(localIndices),
        ) as OrderedSet<UnitIndex>,
      })
    }

    if (elementsPerUnit.length === 0) return []
    return [StructureElement.Loci(structure, elementsPerUnit)]
  })
}

async function handleSelectionClick(protein: VoraProteinChain, index: number) {
  const part = protein.sequence.at(index)
  if (part == null || part.missing) return

  const component = await part.residue.ensureComponent()
  if (component == null) return

  vm.managers.interaction.selectOnly(component)

  lastClickedSelected = { proteinRef: protein.component.ref, index }
}

async function handleSelectionCtrlClick(
  protein: VoraProteinChain,
  index: number,
) {
  const part = protein.sequence.at(index)
  if (part == null || part.missing) return

  const component = await part.residue.ensureComponent()
  if (component == null) return

  vm.managers.interaction.selectToggle(component)

  lastClickedSelected = { proteinRef: protein.component.ref, index }
}

async function handleSelectionShiftClick(
  protein: VoraProteinChain,
  index: number,
) {
  if (lastClickedSelected == null) {
    await handleSelectionClick(protein, index)
    return
  }

  const part = protein.sequence.at(index)
  if (part == null || part.missing) return

  const lastPart = proteinsPerChain.value
    .find((p) => p.component.ref === lastClickedSelected!.proteinRef)
    ?.sequence.at(lastClickedSelected!.index)

  if (lastPart == null || lastPart.missing || part == null) {
    await handleSelectionClick(protein, index)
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

    const selectedResidues = protein.sequence
      .slice(start, end + 1)
      .filter((p) => p.missing === false)
    const loci = buildResidueRangeLoci(selectedResidues)
    loci.forEach((item) => vm.managers.interaction.select(item))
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

    const rangeProteins = proteinsPerChain.value.slice(
      start.proteinIndex,
      end.proteinIndex + 1,
    )

    const selectedResidues = rangeProteins.flatMap((p, i, arr) => {
      const structure = p.model.structure
      switch (i) {
        case 0:
          // first protein chain
          return p.sequence
            .slice(start.residueIndex)
            .filter((part) => part.missing === false)
            .map((part) => ({
              structure,
              residue: part.residue,
            }))

        case arr.length - 1:
          // last protein chain
          return p.sequence
            .slice(0, end.residueIndex + 1)
            .filter((part) => part.missing === false)
            .map((part) => ({
              structure,
              residue: part.residue,
            }))

        // middle protein chains
        default:
          return p.sequence
            .filter((part) => part.missing === false)
            .map((part) => ({
              structure,
              residue: part.residue,
            }))
      }
    })

    const loci = buildResidueRangeLoci(selectedResidues)
    loci.forEach((item) => vm.managers.interaction.select(item))
  }

  lastClickedSelected = { proteinRef: protein.component.ref, index }
}

function handleSelectionDblClick(
  event: PointerEvent,
  protein: VoraProteinChain,
  index: number,
) {
  void (async () => {
    const part = protein.sequence.at(index)
    if (part == null || part.missing) return

    const component = await part.residue.ensureComponent()
    if (component == null) return
    if (!vm.plugin.state.data.cells.has(component.ref)) return

    // logic copied from TreeSection.vue
    vm.managers.camera.focusObject({
      targets: [
        {
          targetRef: component.ref,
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
        await handleSelectionCtrlClick(protein, index)
        break
      case event.shiftKey:
        await handleSelectionShiftClick(protein, index)
        break
      default:
        await handleSelectionClick(protein, index)
        break
    }
  })()
}
</script>

<template>
  <div
    ref="panelRef"
    class="panel shrink-0 bg-[#283136] text-white google-sans-code leading-none text-[1em] grid grid-cols-[80px_auto] auto-rows-max gap-0 w-full h-full overflow-auto"
    @scroll="handlePanelScroll"
  >
    <div
      v-if="sequenceRenderLimited"
      class="col-span-2 w-full h-[calc(2em+14px)] flex flex-col justify-center items-center gap-2 p-2"
    >
      <div class="text-center text-[12px] text-[#ffcc80]">
        대용량 시퀀스({{ totalResidueCount.toLocaleString() }} residues)는 기본
        렌더링을 제한합니다.
      </div>
      <button
        class="px-2 py-1 text-[12px] bg-[#3d4a52] hover:bg-[#4b5b65] rounded"
        @click="allowLargeSequenceRender = true"
      >
        시퀀스 렌더링 강제 실행
      </button>
    </div>

    <div
      v-if="sequenceVirtualized && virtualTopSpacerHeight > 0"
      class="col-span-2"
      :style="{ height: `${virtualTopSpacerHeight}px` }"
    />

    <SequencePanelRow
      v-for="protein in virtualProteinsPerChain"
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

    <div
      v-if="sequenceVirtualized && virtualBottomSpacerHeight > 0"
      class="col-span-2"
      :style="{ height: `${virtualBottomSpacerHeight}px` }"
    />

    <div
      v-if="!sequenceRenderLimited && visibleProteinsPerChain.length === 0"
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
