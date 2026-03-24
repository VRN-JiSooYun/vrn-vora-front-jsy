<script setup lang="ts">
import { computed, watch } from 'vue'
import { useLayoutStore } from '../../layout/store'
import { useVoraMolstar } from '../../voramolstar/store'
import SequencePanelRow from './SequencePanelRow.vue'
import type {
  VoraNucleicChain,
  VoraProteinChain,
} from '@vrn-vora-front/components-molstar'
import { StructureElement } from 'molstar/lib/mol-model/structure'

const layout$ = useLayoutStore()
const vm$ = useVoraMolstar()
const vm = vm$.vm!

type SequenceChain = VoraProteinChain | VoraNucleicChain

type SequencePresentPart = {
  missing: false
  code: string
  labelAsymId: string
  labelCompId: string
  labelSeqId: number
  authSeqId: number
  residue: {
    toLoci: (...args: any[]) => any
    selection: {
      state: 'none' | 'partial' | 'all'
    }
    model: {
      structure: {
        ref: string
      }
    }
  }
}

type SequenceMissingPart = {
  missing: true
  code: string
  title: string
}

type SequencePart = SequencePresentPart | SequenceMissingPart

type SequenceRow = {
  chain: SequenceChain
  parts: SequencePart[]
}

type SequenceRowSelectionAnchor = {
  rowKey: string
  index: number
}

let lastClickedSelected: SequenceRowSelectionAnchor | null = null

function getSequenceChainKey(chain: SequenceChain) {
  return `chain:${chain.model.structure.ref}:${chain.entity.type}:${chain.chain}`
}

function toNucleicCode(labelCompId: string) {
  const id = labelCompId.trim().toUpperCase()
  switch (id) {
    case 'A':
    case 'DA':
      return 'A'
    case 'G':
    case 'DG':
      return 'G'
    case 'C':
    case 'DC':
      return 'C'
    case 'U':
    case 'DU':
      return 'U'
    case 'T':
    case 'DT':
      return 'T'
    default:
      return id.at(-1) ?? '?'
  }
}

function isProteinChain(chain: SequenceChain): chain is VoraProteinChain {
  return chain.entity.type === 'protein'
}

function buildSequenceParts(chain: SequenceChain): SequencePart[] {
  if (chain.model.isChainDeleted(chain.chain)) return []

  if (isProteinChain(chain)) {
    return chain.sequence
      .map((part: any) => {
        if (part.missing) {
          return {
            missing: true,
            code: part.code,
            title: 'title' in part ? part.title : `Missing ${part.code}`,
          } satisfies SequenceMissingPart
        }

        if (chain.model.isResidueDeleted(part.residue.residue)) {
          return null
        }

        return {
          missing: false,
          code: part.code,
          labelAsymId: part.labelAsymId,
          labelCompId: part.labelCompId,
          labelSeqId: part.labelSeqId,
          authSeqId: part.authSeqId,
          residue: {
            toLoci: part.residue.toLoci.bind(part.residue),
            selection: part.residue.selection,
            model: part.residue.model,
          },
        } satisfies SequencePresentPart
      })
      .filter((part: SequencePart | null): part is SequencePart => part != null)
  }

  return chain.residues
    .filter((residue) => !chain.model.isResidueDeleted(residue.residue))
    .toSorted((a, b) => a.residue.authSeqId - b.residue.authSeqId)
    .map(
      (residue) =>
        ({
          missing: false,
          code: toNucleicCode(residue.residue.labelCompId),
          labelAsymId: chain.chain,
          labelCompId: residue.residue.labelCompId,
          labelSeqId: residue.residue.labelSeqId,
          authSeqId: residue.residue.authSeqId,
          residue: {
            toLoci: residue.toLoci.bind(residue),
            selection: residue.selection,
            model: residue.model,
          },
        }) satisfies SequencePresentPart,
    )
}

const sequenceRows = computed<SequenceRow[]>(() => {
  const chains = vm$.entries
    .filter((e) => e.format === 'pdb' || e.format === 'mmcif')
    .flatMap((e) => e.models)
    .filter((m) => m.modelVisible)
    .flatMap((m) => [
      ...m.protein.chains.values().toArray(),
      ...m.nucleic.chains.values().toArray(),
    ])

  return chains
    .map((chain) => ({ chain, parts: buildSequenceParts(chain) }))
    .filter((row) => row.parts.some((part) => !part.missing))
})

watch(
  () => sequenceRows.value.length,
  (length) => {
    const rowHeight = 16 * 2 // 1em to px in sequence panel
    const contentHeight = length * rowHeight + 14
    layout$.layout.topPanel.height = Math.min(Math.max(contentHeight, 46), 300)
  },
)

function handleSelectionClick(row: SequenceRow, index: number) {
  const part = row.parts.at(index)
  if (part == null || part.missing) return

  const loci = part.residue.toLoci()
  if (loci == null) return

  vm.managers.interaction.selectOnly(loci)
  lastClickedSelected = { rowKey: getSequenceChainKey(row.chain), index }
}

function handleSelectionCtrlClick(row: SequenceRow, index: number) {
  const part = row.parts.at(index)
  if (part == null || part.missing) return

  const loci = part.residue.toLoci()
  if (loci == null) return

  vm.managers.interaction.selectToggle(loci)
  lastClickedSelected = { rowKey: getSequenceChainKey(row.chain), index }
}

function handleSelectionShiftClick(row: SequenceRow, index: number) {
  if (lastClickedSelected == null) {
    handleSelectionClick(row, index)
    return
  }

  const part = row.parts.at(index)
  if (part == null || part.missing) return

  const lastRow = sequenceRows.value.find(
    (item) => getSequenceChainKey(item.chain) === lastClickedSelected!.rowKey,
  )
  const lastPart = lastRow?.parts.at(lastClickedSelected.index)

  if (lastPart == null || lastPart.missing) {
    handleSelectionClick(row, index)
    return
  }

  if (
    lastPart.residue.model.structure.ref === part.residue.model.structure.ref &&
    lastPart.labelAsymId === part.labelAsymId
  ) {
    // range in same chain
    const [start, end] = [lastClickedSelected.index, index].sort(
      (a, b) => a - b,
    ) as [number, number]

    const remappedBase = row.chain.model.structure.data!

    const loci = row.parts
      .slice(start, end + 1)
      .filter((item): item is SequencePresentPart => item.missing === false)
      .reduce((acc, cur) => {
        const curLoci = cur.residue.toLoci(remappedBase)
        if (curLoci == null) return acc
        const remapped = StructureElement.Loci.remap(curLoci, remappedBase)
        return StructureElement.Loci.union(acc, remapped)
      }, StructureElement.Loci.none(remappedBase))

    vm.managers.interaction.select(loci)
  } else {
    // range across different chains
    const lastRowIndex = sequenceRows.value.findIndex(
      (item) => getSequenceChainKey(item.chain) === lastClickedSelected!.rowKey,
    )
    const currentRowIndex = sequenceRows.value.findIndex(
      (item) =>
        getSequenceChainKey(item.chain) === getSequenceChainKey(row.chain),
    )

    const start = {
      rowIndex: currentRowIndex < lastRowIndex ? currentRowIndex : lastRowIndex,
      residueIndex:
        currentRowIndex < lastRowIndex ? index : lastClickedSelected.index,
    } as const

    const end = {
      rowIndex: currentRowIndex > lastRowIndex ? currentRowIndex : lastRowIndex,
      residueIndex:
        currentRowIndex > lastRowIndex ? index : lastClickedSelected.index,
    } as const

    const rangeParts: Array<{
      structure: any
      residue?: SequencePresentPart['residue']
      chain?: SequenceChain
    }> = []

    sequenceRows.value
      .slice(start.rowIndex, end.rowIndex + 1)
      .forEach((item, i, arr) => {
        const structure = item.chain.model.structure
        const visibleParts = item.parts.filter(
          (part): part is SequencePresentPart => part.missing === false,
        )

        switch (i) {
          case 0:
            visibleParts.slice(start.residueIndex).forEach((part) =>
              rangeParts.push({
                structure,
                residue: part.residue,
              }),
            )
            break

          case arr.length - 1:
            visibleParts.slice(0, end.residueIndex + 1).forEach((part) =>
              rangeParts.push({
                structure,
                residue: part.residue,
              }),
            )
            break

          default:
            rangeParts.push({ structure, chain: item.chain })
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

  lastClickedSelected = { rowKey: getSequenceChainKey(row.chain), index }
}

function handleSelectionDblClick(
  event: PointerEvent,
  row: SequenceRow,
  index: number,
) {
  const part = row.parts.at(index)
  if (part == null || part.missing) return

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
      handleSelectionCtrlClick(row, index)
      break
    case event.shiftKey:
      handleSelectionShiftClick(row, index)
      break
    default:
      handleSelectionClick(row, index)
      break
  }
}
</script>

<template>
  <div
    class="panel shrink-0 bg-[#283136] text-white google-sans-code leading-none text-[1em] grid grid-cols-[80px_auto] auto-rows-max gap-0 w-full h-full overflow-auto"
  >
    <SequencePanelRow
      v-for="row in sequenceRows"
      :key="getSequenceChainKey(row.chain)"
      :vm="vm"
      :row="row"
      @selectiondblclick="
        (event, index) => handleSelectionDblClick(event, row, index)
      "
      @selectionclick="(index) => handleSelectionClick(row, index)"
      @selectionctrlclick="(index) => handleSelectionCtrlClick(row, index)"
      @selectionshiftclick="(index) => handleSelectionShiftClick(row, index)"
    />

    <div
      v-if="sequenceRows.length === 0"
      class="col-span-2 w-full h-[calc(2em+14px)] flex justify-center items-center text-white"
    >
      No Sequence Chain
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
