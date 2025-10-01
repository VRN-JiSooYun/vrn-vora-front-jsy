<script setup lang="ts">
import { ref } from 'vue'
import { PanelSection } from '@vrn-vora-front/components-base'
import {
  VoraMolstar,
  type VoraStructureEntry,
} from '@vrn-vora-front/components-molstar'
import StructureListSectionRow from './BeforeStructureListSectionRow.vue'

const props = defineProps<{
  vm: VoraMolstar
  entries: VoraStructureEntry[]
}>()

const visiblityPins = ref<string[]>([])

function showOnly(entry: VoraStructureEntry) {
  // props.vm.managers.structure.entries
  //   .filter((e) => e !== entry)
  //   .filter((e) => visiblityPins.value.includes(e.data.ref) === false)
  // .forEach((e) => e.setDataVisiblity(false))
  // entry.setDataVisiblity(true)
}

function toggle(entry: VoraStructureEntry) {
  // // pin does not effect on toggle action
  // const nextVisiblity = !entry.dataVisible
  // if (nextVisiblity === false && visiblityPins.value.includes(entry.data.ref)) {
  //   // if entry is pinned, remove it from pinned list
  //   visiblityPins.value = visiblityPins.value.filter(
  //     (ref) => ref !== entry.data.ref,
  //   )
  // }
  // entry.setDataVisiblity(nextVisiblity)
}

let lastClickedEntry = null as VoraStructureEntry | null
function showFromLastClickedTo(entry: VoraStructureEntry) {
  // if (lastClickedEntry == null) return
  // const lastIndex = props.entries.indexOf(lastClickedEntry)
  // const currentIndex = props.entries.indexOf(entry)
  // if (lastIndex === -1 || currentIndex === -1) return
  // const [start, end] = [lastIndex, currentIndex].sort((a, b) => a - b) as [
  //   number,
  //   number,
  // ]
  // Array.from(
  //   {
  //     length: end - start + 1,
  //   },
  //   (_, i) => start + i,
  // ).forEach((index) => {
  //   props.entries[index]!.setDataVisiblity(true)
  // })
}

function toggleVisiblityPinning(entry: VoraStructureEntry) {
  // if (visiblityPins.value.includes(entry.data.ref)) {
  //   // 1. 만약 entry가 pinned에 있다면, pinned에서 제거
  //   visiblityPins.value = visiblityPins.value.filter(
  //     (ref) => ref !== entry.data.ref,
  //   )
  // } else {
  //   // 2. entry가 pinned에 없다면, pinned에 추가하면서 visiblity true 적용
  //   visiblityPins.value.push(entry.data.ref)
  //   entry.setDataVisiblity(true)
  // }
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
      :pinned="visiblityPins.includes(entry.data.ref)"
      @click="(showOnly(entry), (lastClickedEntry = entry))"
      @ctrlclick="(toggle(entry), (lastClickedEntry = entry))"
      @shiftclick="(showFromLastClickedTo(entry), (lastClickedEntry = entry))"
      @dblclick="(toggleVisiblityPinning(entry), (lastClickedEntry = entry))"
    />
  </PanelSection>
</template>
