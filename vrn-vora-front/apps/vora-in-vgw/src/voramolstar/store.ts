import { computed, onScopeDispose, shallowRef, watch } from 'vue'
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
const READONLY_OVERLAY_CHAIN_THRESHOLD = 30

export const useVoraMolstar = defineStore('voramolstar', () => {
  const largeStructureMode = useLocalStorage<'auto' | 'force-on' | 'force-off'>(
    'VGW_VORA_LARGE_STRUCTURE_MODE',
    'auto',
  )
  const polymerGapVisible = useLocalStorage<boolean>(
    'VGW_VORA_POLYMER_GAP_VISIBLE',
    false,
  )

  const vmRef = shallowRef<VoraMolstar>()
  const readonlyOverlay = shallowRef<{
    pdbId: string
    chainCount: number
  }>()
  function setVM(vm: VoraMolstar) {
    vmRef.value = vm

    startWithRCSBPDB()

    if (import.meta.env.DEV) {
      // @ts-expect-error for debugging purpose
      window.vm = vm
      // @ts-expect-error for debugging purpose
      window.plugin = vm.plugin
      // @ts-expect-error
      window.vs = useVoraMolstar()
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
    const normalizedId = id.toUpperCase()

    // Preflight: decide overlay path before heavy structure parse/load.
    try {
      const chainCount =
        await rcsbClient.getDepositedPolymerChainCount(normalizedId)
      console.log(`Chain count for ${normalizedId}: ${chainCount}`)
      if (
        chainCount != null &&
        chainCount >= READONLY_OVERLAY_CHAIN_THRESHOLD
      ) {
        const accepted = window.confirm(
          `체인 수가 ${chainCount}개인 대형 구조입니다. 읽기 전용 오버레이(Mol* 기본 로더)로 여시겠습니까?`,
        )

        if (accepted) {
          readonlyOverlay.value = {
            pdbId: normalizedId,
            chainCount,
          }
          return undefined
        }
      }
    } catch (error) {
      console.warn('[RCSB preflight] chain count lookup failed', error)
    }

    let entry: VoraStructureEntry | undefined = undefined
    try {
      const url = rcsbClient.getPDBUrl(normalizedId)
      entry = await addDataFromUrl(url, ['rcsb', normalizedId])
    } catch {
      try {
        const file = await rcsbClient.getPDBFileFromModelServer(normalizedId)
        entry = await addDataFromFile(file)
      } catch {
        useNotificationStore().push({
          type: 'error',
          service: 'voramolstar',
          title: `Failed to load RCSB PDB entry: ${normalizedId}`,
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

  function isLargeStructureModel(model: (typeof models.value)[number]) {
    if (model.metadata.largeStructureAuto) return true

    const proteinChains = model.protein.chains.size
    const proteinResidues = model.protein.chains
      .values()
      .toArray()
      .reduce(
        (sum, chain) => sum + (chain.residueCount ?? chain.residues.length),
        0,
      )
    const atomCount = model.model.data?.atomicHierarchy.atoms._rowCount ?? 0

    return (
      proteinResidues >= 100000 || proteinChains >= 500 || atomCount >= 1000000
    )
  }

  const anyLargeStructureIncluded = computed(() =>
    includedModels.value.some((model) => isLargeStructureModel(model)),
  )

  const chainOnlyMode = computed(() => {
    switch (largeStructureMode.value) {
      case 'force-on':
        return true
      case 'force-off':
        return false
      default:
        return anyLargeStructureIncluded.value
    }
  })

  watch(
    [vmRef, chainOnlyMode],
    ([vm, chainOnly]) => {
      if (!vm) return
      vm.managers.structure.chainOnlyMode.next(chainOnly)
      vm.managers.interaction.setGranularity(chainOnly ? 'chain' : 'element')

      if (!chainOnly) {
        void (async () => {
          for (const model of vm.managers.structure.entries.flatMap(
            (e) => e.models,
          )) {
            for (const chain of model.protein.chains.values()) {
              await chain.ensureAllResidues()
            }
            for (const chain of model.nucleic.chains.values()) {
              await chain.ensureAllResidues()
            }
          }
          vm.managers.structure.changed.next({ reason: 'structure' })
        })()
      }
    },
    { immediate: true },
  )

  watch(
    [vmRef, polymerGapVisible],
    ([vm, visible]) => {
      if (!vm) return
      vm.managers.structure.showPolymerGap.next(visible)
    },
    { immediate: true },
  )

  watch(
    [vmRef, anyLargeStructureIncluded],
    ([vm, hasLarge]) => {
      if (!vm) return
      vm.managers.setting.setPickScale(hasLarge ? 0.1 : 0.25)
    },
    { immediate: true },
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
    anyLargeStructureIncluded,
    largeStructureMode,
    chainOnlyMode,
    polymerGapVisible,
    readonlyOverlay,
    closeReadonlyOverlay: () => {
      readonlyOverlay.value = undefined
    },
  }
})
