import { computed, reactive } from 'vue'
import { defineStore } from 'pinia'
import { useVoraMolstar } from '../voramolstar/store'
import { getRows } from './ListRowMaker'

export const useList = defineStore('list', () => {
  const vm$ = useVoraMolstar()

  const selecteds = reactive(new Set<string>()) // model ref id
  const pinneds = reactive(new Set<string>()) // model ref id

  const rows = computed(() => getRows(vm$.entries, pinneds))

  return {
    selecteds,
    pinneds,
    rows,
  }
})
