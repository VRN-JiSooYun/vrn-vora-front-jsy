import { shallowRef } from 'vue'
import { useRoute } from 'vue-router'
import { defineStore } from 'pinia'
import { useLocalStorage, whenever } from '@vueuse/core'
import type {
  VoraMolstar,
  VoraStructureEntry,
} from '@vrn-vora-front/components-molstar'
import { useNotificationStore } from '../notification/store'
import { rcsbClient } from '../clients/RCSBClient'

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

    for (const id of pdbs) await addData(rcsbClient.getPDBUrl(id), ['rcsb', id])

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

  async function addData(
    file: File,
    recent?: Recent,
  ): Promise<VoraStructureEntry | undefined>
  async function addData(
    url: string,
    recent?: Recent,
  ): Promise<VoraStructureEntry | undefined>
  async function addData(
    resource: File | string,
    recent?: Recent,
  ): Promise<VoraStructureEntry | undefined> {
    let entry: VoraStructureEntry | undefined = undefined

    const vm = vmRef.value
    if (vm == null) {
      console.error('Plugin is not initialized.')
      return entry
    }

    const noti$ = useNotificationStore()

    if (resource instanceof File) {
      const notiId = noti$.push({
        type: 'progress',
        service: 'voramolstar',
        title: `Loading file`,
        detail: `${resource.name}`,
        progress: Number.POSITIVE_INFINITY,
      })

      entry = await vm.managers.structure
        .createEntryFromFile(resource)
        .catch((error) => {
          noti$.push({
            type: 'error',
            service: 'voramolstar',
            title: `Failed to load file: ${resource.name}`,
            detail: error.message,
          })
          return undefined
        })
        .finally(() => {
          noti$.remove(notiId)
        })
    } else {
      const resourceName = resource.split('/').pop() ?? resource
      const notiId = noti$.push({
        type: 'progress',
        service: 'voramolstar',
        title: `Loading from asset`,
        detail: `${resourceName}`,
        progress: Number.POSITIVE_INFINITY,
      })

      entry = await vm.managers.structure
        .createEntryFromUrl(resource)
        .catch((error) => {
          noti$.push({
            type: 'error',
            service: 'voramolstar',
            title: `Failed to load asset`,
            detail: error.message,
          })

          return undefined
        })
        .finally(() => {
          noti$.remove(notiId)
        })
    }

    if (recent) addRecent(recent)

    return entry
  }

  const entries = shallowRef<VoraStructureEntry[]>([])
  whenever(vmRef, (cur, old, cleanup) => {
    const subscription = cur.managers.structure.changed.subscribe(() => {
      entries.value = vmRef.value?.managers.structure.entries.slice() ?? []
    })
    cleanup(() => subscription.unsubscribe())
  })

  return { vm: vmRef, setVM, addData, recents, entries }
})
