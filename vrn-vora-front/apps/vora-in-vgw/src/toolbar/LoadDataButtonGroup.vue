<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useLayoutStore } from '../layout/store'
import { LoadRCSBCommander } from '../commanders/LoadRCSBCommander'
import { LoadMinkysPickCommander } from '../commanders/LoadMinkysPickCommander'
import { useVoraMolstar } from '../voramolstar/store'
import { loadFile } from '../utils/functions/file'

const vm$ = useVoraMolstar()
const { setCommander } = useLayoutStore()

function loadFileFromToolbar() {
  loadFile().then(async (files) => {
    for (const file of files) {
      await vm$.addDataFromFile(file)
    }
  })
}

function openPDBSummary() {
  window.open(
    '/structure/pdb-summary?wasm=1&popup=1',
    '_blank',
    'width=1400,height=750',
  )
}
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="string"
      :name="'Load\nFiles'"
      class="w-auto px-2 noto-sans-kr text-[11px] font-extrabold [&>span]:whitespace-pre-line [&>span]:leading-[12px] [&>span]:text-center"
      title="Load files"
      @click="loadFileFromToolbar"
    />
    <IconButton
      preset="toolbar"
      category="string"
      name="RCSB"
      class="w-auto px-2 noto-sans-kr text-[11px] font-extrabold"
      title="Load from RCSB"
      @click="setCommander(LoadRCSBCommander)"
    />
    <IconButton
      preset="toolbar"
      category="string"
      :name="'Minky\'s\nPick'"
      class="w-auto px-2 noto-sans-kr text-[11px] font-extrabold  [&>span]:whitespace-pre-line [&>span]:leading-[12px] [&>span]:text-center"
      title="Load from Minky's Pick"
      @click="setCommander(LoadMinkysPickCommander)"
    />
    <IconButton
      preset="toolbar"
      category="string"
      :name="'PDB\nSummary'"
      class="w-auto px-2 noto-sans-kr text-[11px] font-extrabold  [&>span]:whitespace-pre-line [&>span]:leading-[12px] [&>span]:text-center"
      title="Load from PDB Summary"
      @click="openPDBSummary"
    />
  </ButtonGroup>
</template>
