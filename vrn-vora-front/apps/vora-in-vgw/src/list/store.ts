import { computed, ref, toRaw } from 'vue'
import { defineStore } from 'pinia'
import { useVoraMolstar } from '../voramolstar/store'
import { getRows } from './ListRowMaker'

export const useList = defineStore('list', () => {
  const vm$ = useVoraMolstar()

  const selecteds = ref(new Set<string>()) // model ref id
  const pinneds = ref(new Set<string>()) // model ref id

  const rows = computed(() => getRows(vm$.entries, pinneds.value))

  vm$.whenVMReady((vm) => {
    vm.managers.structure.changed.subscribe(() => {
      const modelRefs = new Set(
        vm.managers.structure.entries.flatMap((e) =>
          e.models.map((m) => m.model.ref),
        ),
      )

      // https://github.com/vuejs/core/issues/11398
      // vue.js bugs with Set reactivity
      // so we need to use toRaw and re-assign
      selecteds.value = toRaw(selecteds.value).intersection(modelRefs)
      pinneds.value = toRaw(pinneds.value).intersection(modelRefs)
    })
  })

  return {
    selecteds,
    pinneds,
    rows,
  }
})
