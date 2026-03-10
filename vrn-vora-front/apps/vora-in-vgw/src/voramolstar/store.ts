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
type DeleteScope = 'atom' | 'residue' | 'chain'

const MAX_RECENTS = 20
const READONLY_OVERLAY_CHAIN_THRESHOLD = 30
const READONLY_OVERLAY_RESIDUE_THRESHOLD = 3000
const READONLY_OVERLAY_ATOM_THRESHOLD = 30000

export const useVoraMolstar = defineStore('voramolstar', () => {
  const largeStructureMode = computed(() => 'auto' as const)
  const unloadReprOnHide = computed(() => true)
  const polymerGapVisible = useLocalStorage<boolean>(
    'VGW_VORA_POLYMER_GAP_VISIBLE',
    false,
  )
  const memoryBudgetEnabled = computed(() => true)
  const memoryBudgetScoreLimit = useLocalStorage<number>(
    'VGW_VORA_MEMORY_BUDGET_SCORE_LIMIT',
    20000000,
  )

  const vmRef = shallowRef<VoraMolstar>()
  const preferredDeleteScope = shallowRef<DeleteScope | null>(null)
  const includeBusy = shallowRef(false)
  let includeBusyCount = 0
  const INCLUDE_BUSY_MIN_VISIBLE_MS = 180
  function beginIncludeBusy() {
    includeBusyCount += 1
    includeBusy.value = true
    const startedAt = Date.now()

    let done = false
    return () => {
      if (done) return
      done = true
      const remain = Math.max(
        0,
        INCLUDE_BUSY_MIN_VISIBLE_MS - (Date.now() - startedAt),
      )
      setTimeout(() => {
        includeBusyCount = Math.max(0, includeBusyCount - 1)
        if (includeBusyCount === 0) includeBusy.value = false
      }, remain)
    }
  }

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

  function setPreferredDeleteScope(scope: DeleteScope | null) {
    preferredDeleteScope.value = scope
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
      const preflight = await rcsbClient.getEntryPreflight(normalizedId)
      const chainCount = preflight.chainCount ?? 0
      const polymerResidueCount = preflight.polymerResidueCount ?? 0
      const atomCount = preflight.atomCount ?? 0

      const shouldOpenReadonlyOverlay =
        chainCount >= READONLY_OVERLAY_CHAIN_THRESHOLD ||
        polymerResidueCount >= READONLY_OVERLAY_RESIDUE_THRESHOLD ||
        atomCount >= READONLY_OVERLAY_ATOM_THRESHOLD

      if (shouldOpenReadonlyOverlay) {
        const reasons = [
          chainCount >= READONLY_OVERLAY_CHAIN_THRESHOLD
            ? `chains ${chainCount}`
            : null,
          polymerResidueCount >= READONLY_OVERLAY_RESIDUE_THRESHOLD
            ? `residues ${polymerResidueCount}`
            : null,
          atomCount >= READONLY_OVERLAY_ATOM_THRESHOLD
            ? `atoms ${atomCount}`
            : null,
        ]
          .filter((v) => v != null)
          .join(', ')

        const accepted = window.confirm(
          `Large structure detected (${reasons}). Open as read-only overlay (Mol default loader)?`,
        )

        if (accepted) {
          readonlyOverlay.value = {
            pdbId: normalizedId,
            chainCount,
          }
          return undefined
        }

        return undefined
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
  const modelFirstSeenAt = new Map<string, number>()
  whenVMReady((vm) =>
    (() => {
      const subscription = new Subscription()
      subscription.add(
        vm.managers.structure.changed.subscribe(() => {
          entries.value = vmRef.value?.managers.structure.entries.slice() ?? []
          const now = Date.now()
          for (const model of entries.value.flatMap((entry) => entry.models)) {
            if (!modelFirstSeenAt.has(model.model.ref)) {
              modelFirstSeenAt.set(model.model.ref, now)
            }
          }
        }),
      )
      return subscription
    })(),
  )

  const models = computed(() => entries.value.flatMap((e) => e.models))

  const includedModels = computed(() =>
    models.value.filter((m) => m.modelVisible),
  )

  function getDeleteScopeFromGranularity(): DeleteScope {
    const granularity = vmRef.value?.plugin.managers.interactivity.props.granularity
    switch (granularity) {
      case 'element':
      case 'elementInstances':
      case 'residue':
      case 'residueInstances':
      case 'operator':
        return 'residue'
      case 'chain':
      case 'chainInstances':
      case 'entity':
      case 'model':
      case 'structure':
        return 'chain'
      default:
        return 'residue'
    }
  }

  function hasVisibleStructureCompat(
    model: (typeof models.value)[number],
  ) {
    const checker = (model as (typeof model) & {
      hasVisibleStructure?: () => boolean
    }).hasVisibleStructure
    if (typeof checker === 'function') {
      return checker.call(model)
    }

    if (!model.modelVisible) return false
    return [
      model.protein,
      model.nucleic,
      model.ligand,
      model.lipid,
      model.ion,
      model.water,
    ].some((entity) =>
      entity.chains.values().some((chain) => {
        if (model.isChainDeleted(chain.chain)) return false
        return chain.residues.some(
          (residue) => !model.isResidueDeleted(residue.residue),
        )
      }),
    )
  }

  async function cleanupFullyDeletedStructures() {
    const vm = vmRef.value
    if (vm == null) return

    const allEntries = vm.managers.structure.entries.slice()
    const entriesToDelete = allEntries.filter((entry) =>
      entry.models.every((model) => !hasVisibleStructureCompat(model)),
    )
    const entryRefsToDelete = new Set(entriesToDelete.map((entry) => entry.data.ref))

    const modelsToHide = allEntries
      .flatMap((entry) => entry.models)
      .filter((model) => !hasVisibleStructureCompat(model))
      .filter((model) => model.modelVisible)
      .filter((model) => !entryRefsToDelete.has(model.entry.data.ref))

    for (const model of modelsToHide) {
      await model.setModelVisibility(false, { emitChanged: false })
    }

    if (entriesToDelete.length > 0) {
      await vm.cmd.deleteObjects(entriesToDelete.map((entry) => entry.data))
      return
    }

    if (modelsToHide.length > 0) {
      vm.managers.structure.changed.next({ reason: 'soft-delete' })
    }
  }

  async function deleteSelectedTargets(scope: DeleteScope | 'auto' = 'auto') {
    const vm = vmRef.value
    if (vm == null) return 0

    const targetScope =
      scope === 'auto'
        ? (preferredDeleteScope.value ?? getDeleteScopeFromGranularity())
        : scope
    const targetModels = includedModels.value
    if (targetModels.length === 0) return 0

    const hasScheduler = 'scheduler' in window
    const BATCH_SIZE = 8
    for (let i = 0; i < targetModels.length; i += BATCH_SIZE) {
      const batch = targetModels.slice(i, i + BATCH_SIZE)
      for (const model of batch) {
        await model.deleteSelection(targetScope, { emitChanged: false })
      }

      if (hasScheduler) {
        // @ts-expect-error scheduler typing is not available in TS lib yet
        await window.scheduler.yield()
      } else {
        await Promise.resolve()
      }
    }
    await cleanupFullyDeletedStructures()
    vm.managers.interaction.clearSelections()
    preferredDeleteScope.value = null
    vm.managers.structure.changed.next({ reason: 'soft-delete' })
    return targetModels.length
  }

  const modelMemoryCosts = computed(() =>
    includedModels.value.map((model) => {
      const proteinChains = model.protein.chains.size
      const proteinResidues = [...model.protein.chains.values()].reduce(
        (sum, chain) => sum + (chain.residueCount ?? chain.residues.length),
        0,
      )
      const atomCount = model.model.data?.atomicHierarchy.atoms._rowCount ?? 0

      // heuristic score for relative cleanup priority
      const score =
        atomCount * 4 + proteinResidues * 28 + proteinChains * 12000 + 200000

      return {
        model,
        entryLabel: model.entry.label,
        modelLabel: model.label,
        proteinChains,
        proteinResidues,
        atomCount,
        score,
      }
    }),
  )

  const totalMemoryCostScore = computed(() =>
    modelMemoryCosts.value.reduce((sum, item) => sum + item.score, 0),
  )

  const memoryBudgetExceeded = computed(
    () =>
      memoryBudgetEnabled.value &&
      includedModels.value.length > 1 &&
      totalMemoryCostScore.value > memoryBudgetScoreLimit.value,
  )

  const cleanupCandidates = computed(() => {
    if (!memoryBudgetExceeded.value) return []

    const now = Date.now()
    const RECENT_MODEL_GRACE_MS = 90_000

    const sorted = [...modelMemoryCosts.value]
      .filter((item) => item.model.metadata.stars === 0)
      .filter((item) => item.model.selection.state === 'none')
      .filter((item) => {
        const seenAt = modelFirstSeenAt.get(item.model.model.ref)
        if (seenAt == null) return true
        return now - seenAt >= RECENT_MODEL_GRACE_MS
      })
      .sort((a, b) => b.score - a.score)

    let over = totalMemoryCostScore.value - memoryBudgetScoreLimit.value
    const picked: (typeof sorted)[number][] = []
    const maxPick = Math.max(0, includedModels.value.length - 1)
    for (const item of sorted) {
      if (picked.length >= maxPick) break
      if (over <= 0 && picked.length > 0) break
      picked.push(item)
      over -= item.score
    }

    return picked
  })

  const expectedCleanupScore = computed(() =>
    cleanupCandidates.value.reduce((sum, item) => sum + item.score, 0),
  )

  function hideCleanupCandidates() {
    const candidates = cleanupCandidates.value
    if (candidates.length === 0) return

    for (const candidate of candidates) {
      candidate.model.setModelVisibility(false)
    }

    useNotificationStore().push({
      type: 'success',
      service: 'voramolstar',
      title: 'Memory cleanup applied',
      detail: `${candidates.length} model(s) hidden, score -${expectedCleanupScore.value.toLocaleString()}`,
    })
  }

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

  const chainOnlyMode = computed(() => anyLargeStructureIncluded.value)

  watch(
    [vmRef, chainOnlyMode],
    ([vm, chainOnly]) => {
      if (!vm) return
      vm.managers.structure.chainOnlyMode.next(chainOnly)
      vm.managers.interaction.setGranularity(chainOnly ? 'chain' : 'element')

      if (!chainOnly) {
        void (async () => {
          for (const model of vm.managers.structure.entries.flatMap((e) => e.models)) {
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
    [vmRef, unloadReprOnHide],
    ([vm, enabled]) => {
      if (!vm) return
      vm.managers.structure.unloadReprOnModelHide.next(enabled)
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
    includeBusy,
    beginIncludeBusy,
    setVM,
    whenVMReady,
    addDataFromFile,
    addDataFromUrl,
    addDataFromRCSB,
    recents,
    entries,
    models,
    includedModels,
    setPreferredDeleteScope,
    deleteSelectedTargets,
    modelMemoryCosts,
    totalMemoryCostScore,
    memoryBudgetEnabled,
    memoryBudgetScoreLimit,
    memoryBudgetExceeded,
    cleanupCandidates,
    expectedCleanupScore,
    hideCleanupCandidates,
    anyLargeStructureIncluded,
    largeStructureMode,
    chainOnlyMode,
    polymerGapVisible,
    unloadReprOnHide,
    readonlyOverlay,
    closeReadonlyOverlay: () => {
      readonlyOverlay.value = undefined
    },
  }
})
