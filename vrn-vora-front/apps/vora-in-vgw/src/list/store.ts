import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { useVoraMolstar } from '../voramolstar/store'
import { getRows } from './ListRowMaker'

export const useList = defineStore('list', () => {
  const vm$ = useVoraMolstar()

  const selecteds = ref(new Set<string>()) // model ref id
  const pinneds = ref(new Set<string>()) // model ref id

  const rows = computed(() => getRows(vm$.entries, pinneds.value))

  vm$.whenVMReady((vm) =>
    vm.managers.structure.changed.subscribe(() => {
      const modelRefs = new Set(
        vm.managers.structure.entries.flatMap((e) =>
          e.models.map((m) => m.model.ref),
        ),
      )

      selecteds.value = selecteds.value.intersection(modelRefs)
      pinneds.value = pinneds.value.intersection(modelRefs)
    }),
  )

  return {
    selecteds,
    pinneds,
    rows,
  }
})
