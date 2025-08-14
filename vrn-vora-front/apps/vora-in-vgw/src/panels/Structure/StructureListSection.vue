<script setup lang="ts">
import { PanelSection } from '@vrn-vora-front/components-base'
import {
  VoraMolstar,
  type VoraStructureEntry,
} from '@vrn-vora-front/components-molstar'
import StructureListSectionRow from './StructureListSectionRow.vue'

const props = defineProps<{
  vm: VoraMolstar
  entries: VoraStructureEntry[]
}>()

function toggle(entry: VoraStructureEntry) {
  entry.setDataVisiblity(!entry.dataVisible)
}

function showOnly(entry: VoraStructureEntry) {
  props.vm.managers.structure.entries
    .filter((e) => e !== entry)
    .forEach((e) => e.setDataVisiblity(false))

  entry.setDataVisiblity(true)
}

let lastClickedEntry = null as VoraStructureEntry | null
function showFromLastClickedTo(entry: VoraStructureEntry) {
  if (lastClickedEntry == null) return

  const lastIndex = props.entries.indexOf(lastClickedEntry)
  const currentIndex = props.entries.indexOf(entry)
  if (lastIndex === -1 || currentIndex === -1) return

  const [start, end] = [lastIndex, currentIndex].sort((a, b) => a - b) as [
    number,
    number,
  ]

  Array.from(
    {
      length: end - start + 1,
    },
    (_, i) => start + i,
  ).forEach((index) => {
    props.entries[index].setDataVisiblity(true)
  })
}
</script>

<template>
  <PanelSection
    title="list"
    :minHeight="80"
    :initial="{ open: true, height: 80 }"
  >
    <StructureListSectionRow
      v-for="entry in entries"
      :key="entry.data.obj!.id"
      :vm="vm!"
      :entry="entry"
      @click="(showOnly(entry), (lastClickedEntry = entry))"
      @ctrlclick="(toggle(entry), (lastClickedEntry = entry))"
      @shiftclick="(showFromLastClickedTo(entry), (lastClickedEntry = entry))"
    />
  </PanelSection>
</template>
