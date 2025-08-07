import { shallowRef } from 'vue'
import { useRoute } from 'vue-router'
import { defineStore } from 'pinia'
import { useLocalStorage } from '@vueuse/core'
import { loadFromRCSB } from '../logics/resource'
import type { VoraMolstar } from '@vrn-vora-front/components-molstar'
import { useRCSBEntryIdsQuery } from '../queries/rcsbEntryIds'

type Recent =
  | [type: 'minkyspick', category: string, detail: string]
  | [type: 'rcsb', code: string]

export const useVoraMolstar = defineStore('voramolstar', () => {
  const vmRef = shallowRef<VoraMolstar>()

  const recents = useLocalStorage<Recent[]>('VGW_VORA_RECENTS', [])

  const route = useRoute()

  function setVM(vm: VoraMolstar) {
    vmRef.value = vm

    startWithRCSBPDB()

    if (import.meta.env.DEV) {
      // @ts-expect-error for debugging purpose
      window.vm = vm
      // @ts-expect-error for debugging purpose
      window.plugin = vm.plugin
    }
  }

  async function startWithRCSBPDB() {
    const rawRcsbPdbSearchParam = route.query.rcsb_pdb as
      | string
      | string[]
      | undefined

    const pdbs = (
      Array.isArray(rawRcsbPdbSearchParam)
        ? rawRcsbPdbSearchParam
        : typeof rawRcsbPdbSearchParam === 'string'
          ? [rawRcsbPdbSearchParam]
          : []
    ).map((p) => p.trim().toUpperCase())

    console.info(`Start with RCSB PDB entry: ${pdbs.join(', ')}`)
    for (const id of pdbs) {
      await addData(loadFromRCSB(id), ['rcsb', id])
        .then(() => {
          console.info(`Loaded RCSB PDB entry ${id} successfully.`)
        })
        .catch((error) => {
          console.error(`Failed to load RCSB PDB entry ${id}:`, error)
        })
    }
  }

  function addRecent(recent: Recent) {
    const existingIndex = recents.value.findIndex(
      (r: unknown) => JSON.stringify(r) === JSON.stringify(recent),
    )
    // 있으면 지운다
    if (existingIndex !== -1) recents.value.splice(existingIndex, 1)

    // 맨 앞에 추가한다
    recents.value.unshift(recent)

    // 최근 5개만 유지한다
    if (recents.value.length > 5) recents.value.pop()
  }

  async function addData(file: File, recent?: Recent): Promise<void>
  async function addData(url: string, recent?: Recent): Promise<void>
  async function addData(
    resource: File | string,
    recent?: Recent,
  ): Promise<void> {
    const vm = vmRef.value
    if (vm == null) {
      console.error('Plugin is not initialized.')
      return
    }

    if (resource instanceof File) {
      await vm.managers.structure.createEntryFromFile(resource)
    } else {
      await vm.managers.structure.createEntryFromUrl(resource)
    }

    if (recent) addRecent(recent)
  }

  return { vm: vmRef, setVM, addData, recents }
})
