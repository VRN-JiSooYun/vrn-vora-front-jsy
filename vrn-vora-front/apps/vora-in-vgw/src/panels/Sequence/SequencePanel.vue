<script setup lang="ts">
import { computed } from 'vue'
import { useLayoutStore } from '../../layout/store'
import { useVoraMolstar } from '../../voramolstar/store'
import SequencePanelRow from './SequencePanelRow.vue'

const layout$ = useLayoutStore()
const vm$ = useVoraMolstar()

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
      :vm="vm$.vm!"
      :protein="protein"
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
