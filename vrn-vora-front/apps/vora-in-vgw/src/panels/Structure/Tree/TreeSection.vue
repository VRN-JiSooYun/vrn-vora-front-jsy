<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { getTreeRows, type ChainRow, type Row } from './TreeRowMaker'
import { PanelSection } from '@vrn-vora-front/components-base'
import TreeSectionRow from './TreeSectionRow.vue'
import { useVoraMolstar } from '../../../voramolstar/store'
import { StructureElement } from 'molstar/lib/mol-model/structure'
import { useEventListener } from '@vueuse/core'

const vm$ = useVoraMolstar()
const props = {
  get vm() {
    return vm$.vm!
  },
  get entries() {
    return vm$.entries
  },
}

const rows = computed(() => getTreeRows(props.entries))

const treeViewportRef = ref<HTMLDivElement>()
const treeScrollTop = ref(0)
const treeViewportHeight = ref(0)
const TREE_ROW_HEIGHT_PX = 22
const TREE_VIRTUAL_OVERSCAN = 12
const TREE_VIRTUAL_ROW_THRESHOLD = 200
const TREE_RESIDUE_HYDRATE_PRIORITY_MIN = 24

const treeVirtualized = computed(
  () => rows.value.length > TREE_VIRTUAL_ROW_THRESHOLD,
)

function refreshTreeViewportHeight() {
  treeViewportHeight.value = treeViewportRef.value?.clientHeight ?? 0
}

function handleTreeScroll() {
  treeScrollTop.value = treeViewportRef.value?.scrollTop ?? 0
}

onMounted(() => {
  refreshTreeViewportHeight()
})

useEventListener(window, 'resize', () => {
  refreshTreeViewportHeight()
})

const treeVirtualStartIndex = computed(() => {
  if (!treeVirtualized.value) return 0
  return Math.max(
    0,
    Math.floor(treeScrollTop.value / TREE_ROW_HEIGHT_PX) -
      TREE_VIRTUAL_OVERSCAN,
  )
})

const treeVirtualVisibleCount = computed(() => {
  if (!treeVirtualized.value) return rows.value.length
  const viewportRows = Math.ceil(treeViewportHeight.value / TREE_ROW_HEIGHT_PX)
  return viewportRows + TREE_VIRTUAL_OVERSCAN * 2
})

const treeVirtualEndIndex = computed(() => {
  if (!treeVirtualized.value) return rows.value.length
  return Math.min(
    rows.value.length,
    treeVirtualStartIndex.value + treeVirtualVisibleCount.value,
  )
})

const treeVirtualRows = computed(() =>
  rows.value.slice(treeVirtualStartIndex.value, treeVirtualEndIndex.value),
)

const treeVirtualTopSpacerHeight = computed(() =>
  treeVirtualized.value ? treeVirtualStartIndex.value * TREE_ROW_HEIGHT_PX : 0,
)

const treeVirtualBottomSpacerHeight = computed(() =>
  treeVirtualized.value
    ? (rows.value.length - treeVirtualEndIndex.value) * TREE_ROW_HEIGHT_PX
    : 0,
)

async function yieldTreeHydration() {
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => resolve())
  })
}

let lastClickedSelected = null as Row | null
function getRowLoci(row: Row) {
  if (row.type === 'residue') {
    return row.residue.toLoci(row.entryTarget.data)
  }
  if (row.type === 'chain') {
    return row.chain.toLoci(row.entryTarget.data)
  }

  const structure = row.target?.data
  if (!structure) return undefined
  return StructureElement.Loci.all(structure)
}

let ensureResidueComponentsInFlight = false

function getDeleteScopeFromRow(row: Row) {
  return row.type === 'residue' ? 'residue' : 'chain'
}

watch(
  rows,
  (nextRows) => {
    if (vm$.chainOnlyMode) return

    const expandedChains = nextRows.filter(
      (row) => row.type === 'chain' && !row.isCollapsed,
    ) as ChainRow[]
    if (expandedChains.length === 0 || ensureResidueComponentsInFlight) return

    const visibleExpandedChainIds = new Set(
      treeVirtualRows.value
        .filter((row) => row.type === 'chain' && !row.isCollapsed)
        .map((row) => row.id),
    )

    const orderedExpandedChains = expandedChains.toSorted((a, b) => {
      const aVisible = visibleExpandedChainIds.has(a.id) ? 0 : 1
      const bVisible = visibleExpandedChainIds.has(b.id) ? 0 : 1
      return aVisible - bVisible
    })

    const priorityResidues = []
    const deferredResidues = []
    const priorityResidueCount = Math.max(
      TREE_RESIDUE_HYDRATE_PRIORITY_MIN,
      treeVirtualVisibleCount.value,
    )

    for (const row of orderedExpandedChains) {
      const pendingResidues = row.chain.residues.filter(
        (residue) => residue.component == null,
      )
      if (pendingResidues.length === 0) continue

      priorityResidues.push(...pendingResidues.slice(0, priorityResidueCount))
      deferredResidues.push(...pendingResidues.slice(priorityResidueCount))
    }

    const residues = [...priorityResidues, ...deferredResidues]
    if (residues.length === 0) return

    ensureResidueComponentsInFlight = true
    void (async () => {
      try {
        const batchSize = 4
        for (let i = 0; i < residues.length; i += batchSize) {
          const batch = residues.slice(i, i + batchSize)
          if (batch.length === 0) continue
          props.vm.managers.structure.changed.next({ reason: 'ui' })
          await yieldTreeHydration()
        }
      } finally {
        ensureResidueComponentsInFlight = false
      }
    })()
  },
  { immediate: true },
)

function handleSelectionCtrlClick(row: Row) {
  const loci = getRowLoci(row)
  if (loci == null) return

  props.vm.managers.interaction.selectToggle(loci)

  lastClickedSelected = row
}

function handleSelectionShiftClick(row: Row) {
  const loci = getRowLoci(row)
  if (loci == null) return
  void hydrateChainRowIfNeeded(row)
  vm$.setPreferredDeleteScope(getDeleteScopeFromRow(row))

  if (lastClickedSelected == null) {
    handleSelectionClick(row)
    return
  }

  const lastIndex = rows.value.findIndex(
    (r) => r.id === lastClickedSelected?.id,
  )
  const currentIndex = rows.value.findIndex((r) => r.id === row.id)
  if (lastIndex === -1 || currentIndex === -1) {
    handleSelectionClick(row)
    return
  }

  const [start, end] = [lastIndex, currentIndex].sort((a, b) => a - b) as [
    number,
    number,
  ]

  const sliced = rows.value.slice(start, end + 1)
  const TypeLevel = {
    model: 0,
    entity: 1,
    chain: 2,
    residue: 3,
  } as const

  const chunks = [] as Row[][]
  const workingArr = [] as Row[]

  for (const r of sliced) {
    if (workingArr.length === 0) {
      workingArr.push(r)
      continue
    }

    const first = workingArr.at(0)!
    const firstLevel = TypeLevel[first.type]

    const last = workingArr.at(-1)!
    const lastLevel = TypeLevel[last.type]

    const currentLevel = TypeLevel[r.type]

    if (currentLevel >= lastLevel) {
      // go deeper or same level
      workingArr.push(r)
    } else if (currentLevel > firstLevel) {
      // go lower but not out of range
      const lastIndex = workingArr.findIndex(
        (wr) => TypeLevel[wr.type] > currentLevel,
      )
      workingArr.splice(lastIndex)
      workingArr.push(r)
    } else {
      // out of range
      const isMultiFirstLevel =
        workingArr.filter((wr) => TypeLevel[wr.type] === firstLevel).length > 1

      if (isMultiFirstLevel) {
        chunks.push(
          workingArr.filter((wr) => TypeLevel[wr.type] === firstLevel),
        )
      } else {
        chunks.push([workingArr.at(0)!])
      }

      workingArr.splice(0)
      workingArr.push(r)
    }
  }

  while (workingArr.length > 0) {
    const firstLevel = TypeLevel[workingArr.at(0)!.type]

    const isMultiFirstLevel =
      workingArr.filter((wr) => TypeLevel[wr.type] === firstLevel).length > 1

    if (isMultiFirstLevel) {
      const lastIndex = workingArr.findLastIndex(
        (wr) => TypeLevel[wr.type] === firstLevel,
      )
      const chunk = workingArr.slice(0, lastIndex)
      chunks.push(chunk)

      workingArr.splice(0, chunk.length)
    } else if (workingArr.length !== 1) {
      workingArr.shift()
    } else {
      const row = workingArr.shift()!
      chunks.push([row])
    }
  }

  // GOLDEN RULE: current row whenever
  chunks.push([row])

  Map.groupBy(chunks.flat(), (row) => row.entryTarget.ref)
    .values()
    .forEach((rows) => {
      if (rows.length === 0) return
      const remappedBase = rows.at(0)!.entryTarget.data!

      const loci = rows.reduce((acc, cur) => {
        const curLoci = getRowLoci(cur)
        if (curLoci == null) return acc

        const remapped = StructureElement.Loci.remap(curLoci, remappedBase)
        return StructureElement.Loci.union(acc, remapped)
      }, StructureElement.Loci.none(remappedBase))
      props.vm.managers.interaction.select(loci)
    })

  lastClickedSelected = row
}

function handleSelectionDblClick(row: Row, event: PointerEvent) {
  const loci = getRowLoci(row)
  if (loci == null) return

  props.vm.managers.camera.focusLoci(loci, {
    durationMs: 250,
  })
  setTimeout(() => {
    props.vm.managers.setting.setClipping()
  }, 260)

  switch (true) {
    case event.ctrlKey && event.shiftKey:
      return
    case event.ctrlKey:
      handleSelectionCtrlClick(row)
      break
    case event.shiftKey:
      handleSelectionShiftClick(row)
      break
    default:
      handleSelectionClick(row)
      break
  }
}

function handleSelectionClick(row: Row) {
  const loci = getRowLoci(row)
  if (loci == null) return

  props.vm.managers.interaction.selectOnly(loci)

  lastClickedSelected = row
}

async function hydrateChainRowIfNeeded(row: Row) {
  if (!vm$.chainOnlyMode) return
  if (row.type !== 'chain') return

  const entityType = row.chain.entity.type
  if (entityType !== 'protein' && entityType !== 'nucleic') return
}
</script>

<template>
  <PanelSection title="tree">
    <div
      ref="treeViewportRef"
      class="h-full overflow-auto"
      @scroll="handleTreeScroll"
    >
      <div
        v-if="treeVirtualized && treeVirtualTopSpacerHeight > 0"
        :style="{ height: `${treeVirtualTopSpacerHeight}px` }"
      />

      <TreeSectionRow
        v-for="row in treeVirtualRows"
        :key="row.id"
        :vm="props.vm"
        :row="row"
        @selectionctrlclick="handleSelectionCtrlClick(row)"
        @selectionshiftclick="handleSelectionShiftClick(row)"
        @selectiondblclick="handleSelectionDblClick(row, $event)"
        @selectionclick="handleSelectionClick(row)"
      />

      <div
        v-if="treeVirtualized && treeVirtualBottomSpacerHeight > 0"
        :style="{ height: `${treeVirtualBottomSpacerHeight}px` }"
      />
    </div>
  </PanelSection>
</template>
