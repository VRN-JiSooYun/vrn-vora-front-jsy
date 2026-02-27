<script setup lang="ts">
import { computed, watch } from 'vue'
import { getTreeRows, type Row, type ChainRow } from './TreeRowMaker'
import { PanelSection } from '@vrn-vora-front/components-base'
import TreeSectionRow from './TreeSectionRow.vue'
import { useVoraMolstar } from '../../../voramolstar/store'
import { StructureElement } from 'molstar/lib/mol-model/structure'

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

let lastClickedSelected = null as Row | null
let ensureResidueComponentsInFlight = false

watch(
  rows,
  (nextRows) => {
    if (vm$.chainOnlyMode) return

    const expandedChains = nextRows.filter(
      (row) => row.type === 'chain' && !row.isCollapsed,
    )
    if (expandedChains.length === 0 || ensureResidueComponentsInFlight) return

    const residues = expandedChains
      .flatMap((row) => (row as ChainRow).chain.residues)
      .filter((residue) => residue.component == null)
    if (residues.length === 0) return

    ensureResidueComponentsInFlight = true
    void (async () => {
      try {
        const batchSize = 12
        for (let i = 0; i < residues.length; i += batchSize) {
          const batch = residues.slice(i, i + batchSize)
          await Promise.all(batch.map((residue) => residue.ensureComponent()))
        }

        props.vm.managers.structure.changed.next({ reason: 'ui' })
      } finally {
        ensureResidueComponentsInFlight = false
      }
    })()
  },
  { immediate: true },
)

function handleSelectionCtrlClick(row: Row) {
  if (row.target == null) return
  void hydrateChainRowIfNeeded(row)

  props.vm.managers.interaction.selectToggle(row.target)

  lastClickedSelected = row
}

function handleSelectionShiftClick(row: Row) {
  if (row.target == null) return
  void hydrateChainRowIfNeeded(row)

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
        const curLoci = StructureElement.Loci.all(cur.target.data!)
        const remapped = StructureElement.Loci.remap(curLoci, remappedBase)
        return StructureElement.Loci.union(acc, remapped)
      }, StructureElement.Loci.none(remappedBase))
      props.vm.managers.interaction.select(loci)
    })

  lastClickedSelected = row
}

function handleSelectionDblClick(row: Row, event: PointerEvent) {
  void hydrateChainRowIfNeeded(row)
  props.vm.managers.camera.focusObject({
    targets: [
      {
        targetRef: row.target.ref,
      },
    ],
    // default value for focusObject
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
  if (row.target == null) return
  void hydrateChainRowIfNeeded(row)

  props.vm.managers.interaction.selectOnly(row.target)

  lastClickedSelected = row
}

async function hydrateChainRowIfNeeded(row: Row) {
  if (!vm$.chainOnlyMode) return
  if (row.type !== 'chain') return

  const entityType = row.chain.entity.type
  if (entityType !== 'protein' && entityType !== 'nucleic') return

  await row.chain.ensureAllResidues()
  props.vm.managers.structure.changed.next({ reason: 'structure' })
}
</script>

<template>
  <PanelSection title="tree">
    <TreeSectionRow
      v-for="row in rows"
      :key="row.id"
      :vm="props.vm"
      :row="row"
      @selectionctrlclick="handleSelectionCtrlClick(row)"
      @selectionshiftclick="handleSelectionShiftClick(row)"
      @selectiondblclick="handleSelectionDblClick(row, $event)"
      @selectionclick="handleSelectionClick(row)"
    />
  </PanelSection>
</template>
