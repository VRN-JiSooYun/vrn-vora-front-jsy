<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import { IconButton, IconifyIcon } from '@vrn-vora-front/components-base'
import type { VoraMolstar } from '@vrn-vora-front/components-molstar'

import type { Row } from './TreeRowMaker'
import ModelContent from './TreeSectionRowModelContent.vue'
import EntityContent from './TreeSectionRowEntityContent.vue'
import ChainContent from './TreeSectionRowChainContent.vue'
import ResidueContent from './TreeSectionRowResidueContent.vue'
import ContextMenu from '../../../contextmenu/ContextMenu.vue'
import voraClient from '../../../clients/VORAClient'
import { useNotificationStore } from '../../../notification/store'
import { vClickOrDblclick } from '../../../utils/directives/clickOrDblclick'
import { useVoraMolstar } from '../../../voramolstar/store'
import { StructureElement } from 'molstar/lib/mol-model/structure'

const props = defineProps<{ vm: VoraMolstar; row: Row }>()
const emit = defineEmits<{
  selectionctrlclick: []
  selectionshiftclick: []
  selectiondblclick: [event: PointerEvent]
  selectionclick: []
}>()

const reference = useTemplateRef('row')
const isFloatingOpened = ref(false)
const vm$ = useVoraMolstar()
const notification$ = useNotificationStore()
type VisibleExportLease = {
  structure: (typeof props.row)['target']
  dispose: () => Promise<void>
}
type ChemicalExportFormat = 'mol' | 'mol2' | 'sdf'
const smallMoleculeEntityTypes = new Set(['ligand', 'lipid', 'ion', 'water'])

function isRowSelected() {
  switch (props.row.type) {
    case 'model':
      return props.row.model.selection.state !== 'none'
    case 'entity':
      return props.row.entity.selection.state !== 'none'
    case 'chain':
      return props.row.chain.selection.state !== 'none'
    case 'residue':
      return props.row.residue.selection.state !== 'none'
  }
}

function getRowModel(row: Row) {
  return props.vm.managers.structure.entries
    .flatMap((entry) => entry.models)
    .find((model) => model.structure.ref === row.entryTarget.ref)
}

function getRowExportName() {
  switch (props.row.type) {
    case 'model':
      return props.row.model.exportName
    case 'entity':
      return props.row.entity.exportName
    case 'chain':
      return props.row.chain.exportName
    case 'residue':
      return props.row.residue.exportName
  }
}

function getRowExportTarget() {
  switch (props.row.type) {
    case 'model':
      return props.row.model.transformedStructureRef
        ? props.row.model.transformedStructureRef
        : props.row.target
    case 'entity':
      return props.row.entity.component
    case 'chain':
      return props.row.chain.component ?? props.row.chain.entity.component
    case 'residue':
      return (
        props.row.residue.component ??
        props.row.residue.chain.component ??
        props.row.residue.chain.entity.component
      )
  }
}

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

function getVisibleResidueCountForChemicalExport() {
  switch (props.row.type) {
    case 'model':
      return 0
    case 'entity':
      if (!smallMoleculeEntityTypes.has(props.row.entity.type)) return 0
      return props.row.entity.chains
        .values()
        .toArray()
        .flatMap((chain) =>
          chain.residues.filter(
            (residue) => !chain.model.isResidueDeleted(residue.residue),
          ),
        ).length

    case 'chain': {
      const row = props.row
      if (!smallMoleculeEntityTypes.has(row.chain.entity.type)) return 0
      return row.chain.residues.filter(
        (residue) => !row.chain.model.isResidueDeleted(residue.residue),
      ).length
    }
    case 'residue':
      return smallMoleculeEntityTypes.has(props.row.residue.chain.entity.type)
        ? 1
        : 0
  }
}

function canExportChemicalFormat() {
  const rowModel = getRowModel(props.row)
  return (
    getVisibleResidueCountForChemicalExport() === 1 &&
    canUseChemicalExportManager() &&
    (props.vm.managers.structure.canExportChemicalFormat?.(
      rowModel?.model.data,
    ) ??
      false)
  )
}

function canUseChemicalExportManager() {
  return (
    typeof props.vm.managers.structure.canExportChemicalFormat === 'function' &&
    typeof props.vm.managers.structure.exportToMol === 'function' &&
    typeof props.vm.managers.structure.exportToMol2 === 'function' &&
    typeof props.vm.managers.structure.exportToSdf === 'function'
  )
}

function exportChemicalFile(
  format: ChemicalExportFormat,
  filename: string,
  exportTarget: VisibleExportLease['structure'],
  sourceModel: ReturnType<typeof getRowModel> | undefined,
) {
  if (!canUseChemicalExportManager()) return undefined

  switch (format) {
    case 'mol':
      return props.vm.managers.structure.exportToMol?.(
        filename,
        exportTarget,
        sourceModel?.model.data,
      )
    case 'mol2':
      return props.vm.managers.structure.exportToMol2?.(
        filename,
        exportTarget,
        sourceModel?.model.data,
      )
    case 'sdf':
      return props.vm.managers.structure.exportToSdf?.(
        filename,
        exportTarget,
        sourceModel?.model.data,
      )
  }
}

async function exportStructure(format: 'cif' | 'pdb' | 'mol' | 'mol2' | 'sdf') {
  if (format !== 'cif' && !canExportChemicalFormat()) {
    if (format !== 'pdb') return
  }

  const filename = getRowExportName()
  const target = getRowExportTarget()
  if (target == null) return
  const rowModel = getRowModel(props.row)
  let visibleExport: VisibleExportLease | undefined
  const endBusy = format === 'pdb' ? vm$.beginIncludeBusy() : undefined
  try {
    if (rowModel) {
      visibleExport = await rowModel.createVisibleExportStructure(
        target,
        `${filename}_visible_export`,
      )
    }

    const exportTarget = visibleExport?.structure ?? target
    const file =
      format === 'cif'
        ? props.vm.managers.structure.exportToCif(filename, [exportTarget])
        : format === 'pdb'
          ? await voraClient.convert(
              'cif',
              'pdb',
              props.vm.managers.structure.exportToCif(filename, [exportTarget]),
            )
          : exportChemicalFile(format, filename, exportTarget, rowModel)
    if (file == null) return

    const fileUrl = URL.createObjectURL(file)
    const filea = document.createElement('a')
    filea.href = fileUrl
    filea.download = `${filename}.${format}`
    filea.click()
    URL.revokeObjectURL(fileUrl)
    isFloatingOpened.value = false
  } catch (error) {
    console.error(error)
    notification$.push({
      service: 'tree',
      type: 'error',
      title: `Export to ${format.toUpperCase()} failed`,
      detail: error instanceof Error ? error.message : String(error),
    })
  } finally {
    endBusy?.()
    if (visibleExport) await visibleExport.dispose()
  }
}

function highlightRow() {
  if (props.row.type === 'residue') {
    const loci = props.row.residue.toLoci(props.row.entryTarget.data)
    if (loci != null) props.vm.managers.interaction.highlightOnly(loci)
    return
  }
  if (props.row.type === 'chain') {
    const loci = props.row.chain.toLoci(props.row.entryTarget.data)
    if (loci != null) props.vm.managers.interaction.highlightOnly(loci)
    return
  }

  if (props.row.target)
    props.vm.managers.interaction.highlightOnly(props.row.target)
}

async function exportToCif() {
  await exportStructure('cif')
}

async function exportToPdb() {
  await exportStructure('pdb')
}

async function exportToMol() {
  await exportStructure('mol')
}

async function exportToMol2() {
  await exportStructure('mol2')
}

async function exportToSdf() {
  await exportStructure('sdf')
}

async function deleteFromTreeContextMenu() {
  // 이미 다중 선택 상태면 그 선택 집합 전체를 삭제하고,
  // 선택이 없으면 현재 우클릭 row를 선택 후 삭제한다.
  const scope = props.row.type === 'residue' ? 'residue' : 'chain'
  vm$.setPreferredDeleteScope(scope)
  if (!isRowSelected()) {
    const loci = getRowLoci(props.row)
    if (loci != null) props.vm.managers.interaction.selectOnly(loci)
    else props.vm.managers.interaction.selectOnly(props.row.target)
    await new Promise((resolve) => setTimeout(resolve, 0))
  }
  await vm$.deleteSelectedTargets(scope)
  isFloatingOpened.value = false
}
</script>

<template>
  <div
    ref="row"
    v-click-or-dblclick="{
      click: (event) => {
        switch (true) {
          case event.ctrlKey && event.shiftKey:
            return
          case event.ctrlKey:
            return emit('selectionctrlclick')
          case event.shiftKey:
            return emit('selectionshiftclick')
          default:
            return emit('selectionclick')
        }
      },
      dblclick: (event) => emit('selectiondblclick', event),
    }"
    class="tree-section-row group/row text-xs px-2 flex items-center justify-between hover:bg-black/10 relative google-sans-code"
    @mouseenter="highlightRow()"
    @mouseleave="vm.managers.interaction.clearHighlights()"
    @contextmenu="isFloatingOpened = true"
  >
    <ModelContent
      v-if="row.type === 'model'"
      :row="row"
    />
    <EntityContent
      v-else-if="row.type === 'entity'"
      :row="row"
    />
    <ChainContent
      v-else-if="row.type === 'chain'"
      :row="row"
    />
    <ResidueContent
      v-else-if="row.type === 'residue'"
      :row="row"
    />

    <IconButton
      category="codicon"
      name="kebab-vertical"
      preset="default"
      class="text-gray-600 invisible group-hover/row:visible absolute top-0 right-2"
      @click.stop="isFloatingOpened = true"
    />
  </div>
  <div
    v-if="row.entryLast"
    class="w-[calc(100%-14px)] ml-1.75 h-0 border-b border-white/30"
  ></div>

  <ContextMenu
    v-if="isFloatingOpened"
    :reference="reference"
    :closeFn="() => (isFloatingOpened = false)"
    class="bg-white border border-gray-300 rounded shadow-lg p-1 text-xs"
  >
    <button
      type="button"
      class="cursor-pointer flex items-center w-full px-1 py-0.5 rounded-sm not-disabled:hover:bg-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed"
      @click="exportToCif"
    >
      <IconifyIcon
        collection="mdi"
        name="file-export-outline"
        class="mr-2"
      />
      Export to CIF
    </button>
    <button
      type="button"
      class="cursor-pointer flex items-center w-full px-1 py-0.5 rounded-sm not-disabled:hover:bg-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed"
      @click="exportToPdb"
    >
      <IconifyIcon
        collection="mdi"
        name="file-export-outline"
        class="mr-2"
      />
      Export to PDB
    </button>
    <button
      type="button"
      class="cursor-pointer flex items-center w-full px-1 py-0.5 rounded-sm not-disabled:hover:bg-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed"
      :disabled="!canExportChemicalFormat()"
      @click="exportToMol"
    >
      <IconifyIcon
        collection="mdi"
        name="file-export-outline"
        class="mr-2"
      />
      Export to MOL
    </button>
    <button
      type="button"
      class="cursor-pointer flex items-center w-full px-1 py-0.5 rounded-sm not-disabled:hover:bg-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed"
      :disabled="!canExportChemicalFormat()"
      @click="exportToMol2"
    >
      <IconifyIcon
        collection="mdi"
        name="file-export-outline"
        class="mr-2"
      />
      Export to MOL2
    </button>
    <button
      type="button"
      class="cursor-pointer flex items-center w-full px-1 py-0.5 rounded-sm not-disabled:hover:bg-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed"
      :disabled="!canExportChemicalFormat()"
      @click="exportToSdf"
    >
      <IconifyIcon
        collection="mdi"
        name="file-export-outline"
        class="mr-2"
      />
      Export to SDF
    </button>
    <button
      type="button"
      class="cursor-pointer flex items-center w-full px-1 py-0.5 rounded-sm not-disabled:hover:bg-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed"
      @click="deleteFromTreeContextMenu"
    >
      <IconifyIcon
        collection="mdi"
        name="delete-outline"
        class="mr-2"
      />
      Delete
    </button>
  </ContextMenu>
</template>

<style scoped>
.tree-section-row {
  content-visibility: auto;
  contain-intrinsic-size: auto 22px;
}
</style>
