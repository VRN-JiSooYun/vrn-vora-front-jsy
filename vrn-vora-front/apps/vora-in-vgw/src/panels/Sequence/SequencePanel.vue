<script setup lang="ts">
import { computed } from 'vue'
import { useLayoutStore } from '../../layout/store'
import { useVoraMolstar } from '../../voramolstar/store'
import SequenceRowPerProteinChain from './SequenceRowPerProteinChain.vue'

const layout$ = useLayoutStore()
const vm$ = useVoraMolstar()

const proteinChains = computed(() => {
  return vm$.entries
    .filter((e) => e.format === 'pdb' || e.format === 'mmcif')
    .flatMap((e) => e.models)
    .filter((m) => m.modelVisible)
    .flatMap((m) => m.protein.chains.values().toArray())
})

// scrollIntoView when hovering
const containerHeight = computed(() => {
  if (layout$.layout.topPanel.open === false) return '0px'

  switch (proteinChains.value.length) {
    case 0:
    case 1:
      return `calc(2em * ${1} + 10px)`
    case 2:
      return `calc(2em * ${2} + 10px + 4px)`
    default:
      return `calc(2em * ${3} + 10px + 10px)`
  }
})
</script>

<template>
  <div
    class="panel bg-black text-white google-sans-code leading-none text-[1em] flex flex-col gap-0 overflow-y-auto transition-all duration-300"
    :style="{ height: containerHeight }"
  >
    <SequenceRowPerProteinChain
      v-for="n in proteinChains"
      :key="`${n.model.model.ref}_protein_chain_${n.chain}`"
    />
  </div>
</template>

<style scoped>
.panel {
  &::-webkit-scrollbar {
    background-color: transparent;
    height: 4px;
    width: 4px;
  }
  &:hover::-webkit-scrollbar {
    height: 8px;
    width: 8px;
  }
  &::-webkit-scrollbar-corner {
    background-color: transparent;
  }
  &::-webkit-scrollbar-thumb {
    height: 2px;
    background-color: rgba(255, 255, 255, 0.8);
  }
  &::-webkit-scrollbar-button {
    width: 0;
    height: 0;
  }
}
</style>
