import { computed, onScopeDispose, shallowRef } from 'vue'
import { useRoute } from 'vue-router'
import { defineStore } from 'pinia'
import { useLocalStorage, whenever } from '@vueuse/core'
import type {
  VoraMolstar,
  VoraStructureEntry,
} from '@vrn-vora-front/components-molstar'
import { useNotificationStore } from '../notification/store'
import { rcsbClient } from '../clients/RCSBClient'
import { Subscription } from 'rxjs'

type Recent =
  | [type: 'minkyspick', category: string, detail: string]
  | [type: 'rcsb', code: string]

const MAX_RECENTS = 20

export const useVoraMolstar = defineStore('voramolstar', () => {
  const vmRef = shallowRef<VoraMolstar>()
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
  function whenVMReady(
    action: (vm: VoraMolstar) => unknown,
    cleanupCallback?: () => void,
  ) {
    if (vmRef.value == null)
      whenever(vmRef, (cur, old, cleanup) => {
        const returnValue = action(cur)

        cleanup(() => {
          if (returnValue instanceof Subscription) {
            returnValue.unsubscribe()
          }
          if (cleanupCallback) {
            cleanupCallback()
          }
        })
      })
    else {
      // CAUTION is this really safe?
      const returnValue = action(vmRef.value)
      onScopeDispose(() => {
        if (returnValue instanceof Subscription) {
          returnValue.unsubscribe()
        }
        if (cleanupCallback) {
          cleanupCallback()
        }
      })
    }
  }

  const route = useRoute()
  async function startWithRCSBPDB() {
    const rawRcsbPdbSearchParam = route.query.pdb as
      | string
      | string[]
      | undefined

    const pdbs = (function () {
      function parseConcatenatedPdbIds(concated: string): string[] {
        return concated.split(',').map((p) => p.trim().toUpperCase())
      }

      if (typeof rawRcsbPdbSearchParam === 'string') {
        return parseConcatenatedPdbIds(rawRcsbPdbSearchParam)
      } else if (Array.isArray(rawRcsbPdbSearchParam)) {
        return parseConcatenatedPdbIds(rawRcsbPdbSearchParam.join(','))
      } else {
        return []
      }
    })()

    const notiId = useNotificationStore().push({
      type: 'progress',
      service: 'voramolstar',
      title: `Start with RCSB PDB entry`,
      detail: pdbs.join(', '),
      progress: Number.POSITIVE_INFINITY,
    })

    for (const id of pdbs) await addDataFromRCSB(id)

    useNotificationStore().remove(notiId)
  }

  const recents = useLocalStorage<Recent[]>('VGW_VORA_RECENTS', [])
  function addRecent(recent: Recent) {
    const existingIndex = recents.value.findIndex(
      (r: unknown) => JSON.stringify(r) === JSON.stringify(recent),
    )
    // 있으면 지운다
    if (existingIndex !== -1) recents.value.splice(existingIndex, 1)

    // 맨 앞에 추가한다
    recents.value.unshift(recent)

    if (recents.value.length > MAX_RECENTS) recents.value.pop()
  }

  async function addDataFromFile(file: File) {
    let entry: VoraStructureEntry | undefined = undefined

    const vm = vmRef.value
    if (vm == null) {
      console.error('Plugin is not initialized.')
      return entry
    }

    const noti$ = useNotificationStore()

    const notiId = noti$.push({
      type: 'progress',
      service: 'voramolstar',
      title: `Loading file`,
      detail: `${file.name}`,
      progress: Number.POSITIVE_INFINITY,
    })

    entry = await vm.managers.structure
      .createEntryFromFile(file)
      .catch((error) => {
        noti$.push({
          type: 'error',
          service: 'voramolstar',
          title: `Failed to load file: ${file.name}`,
          detail: error.message,
        })
        return undefined
      })
      .finally(() => {
        noti$.remove(notiId)
      })

    return entry
  }

  async function addDataFromUrl(url: string, recent?: Recent) {
    let entry: VoraStructureEntry | undefined = undefined

    const vm = vmRef.value
    if (vm == null) {
      console.error('Plugin is not initialized.')
      return entry
    }

    const noti$ = useNotificationStore()

    const resourceName = url.split('/').pop() ?? url
    const notiId = noti$.push({
      type: 'progress',
      service: 'voramolstar',
      title: `Loading from asset`,
      detail: `${resourceName}`,
      progress: Number.POSITIVE_INFINITY,
    })

    try {
      entry = await vm.managers.structure.createEntryFromUrl(url)
    } finally {
      noti$.remove(notiId)
    }

    if (entry == null) {
      throw new Error('Failed to load asset')
    }

    if (recent) addRecent(recent)

    return entry
  }

  async function addDataFromRCSB(id: string) {
    let entry: VoraStructureEntry | undefined = undefined
    try {
      const url = rcsbClient.getPDBUrl(id)
      entry = await addDataFromUrl(url, ['rcsb', id.toUpperCase()])
    } catch {
      try {
        const file = await rcsbClient.getPDBFileFromModelServer(id)
        await addDataFromFile(file)
      } catch {
        useNotificationStore().push({
          type: 'error',
          service: 'voramolstar',
          title: `Failed to load RCSB PDB entry: ${id}`,
          detail: `Both primary and secondary data fetch failed.`,
        })
        return undefined
      }
    }

    return entry
  }

  const entries = shallowRef<VoraStructureEntry[]>([])
  whenVMReady((vm) =>
    vm.managers.structure.changed.subscribe(() => {
      entries.value = vmRef.value?.managers.structure.entries.slice() ?? []
    }),
  )

  const models = computed(() => entries.value.flatMap((e) => e.models))

  const includedModels = computed(() =>
    models.value.filter((m) => m.modelVisible),
  )

  return {
    vm: vmRef,
    setVM,
    whenVMReady,
    addDataFromFile,
    addDataFromUrl,
    addDataFromRCSB,
    recents,
    entries,
    models,
    includedModels,
  }
})
