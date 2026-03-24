import { computed, nextTick, onScopeDispose, shallowRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import { defineStore } from 'pinia'
import { useLocalStorage, whenever } from '@vueuse/core'
import type {
  VoraMolstar,
  VoraModelDeleteHistorySnapshot,
  VoraModelSessionSnapshot,
  VoraStructureEntry,
} from '@vrn-vora-front/components-molstar'
import { useNotificationStore } from '../notification/store'
import { rcsbClient } from '../clients/RCSBClient'
import { Subscription } from 'rxjs'
import {
  arrayBufferToBase64,
  base64ToUint8Array,
  buildDefaultSessionFilename,
  createSessionFileBlob,
  downloadBlob,
  openSessionFileWithPicker,
  overwriteSessionFile,
  readSessionFile,
  saveSessionFileWithPicker,
  supportsFileSystemAccessApi,
  type SessionFileEncryptionMode,
  type SessionFileExternalState,
  type SessionFileHandle,
  type SessionFileHistoryEntry,
  type SessionFileModelKey,
  type VoraSessionFilePayload,
} from './session-file'

type Recent =
  | [type: 'minkyspick', category: string, detail: string]
  | [type: 'rcsb', code: string]
type DeleteScope = 'atom' | 'residue' | 'chain'
type SessionHistorySnapshot = {
  modelRefs: string[]
  models: {
    ref: string
    label: string
    snapshot: VoraModelSessionSnapshot
  }[]
}
type SessionHistoryLabelOverlayState = ReturnType<
  VoraMolstar['managers']['structure']['captureLabelOverlayState']
>
type SessionHistoryAtomReprOverlayState = ReturnType<
  VoraMolstar['managers']['structure']['captureAtomReprOverlayState']
>
type SessionHistoryExternalState = {
  pinnedRefs: string[]
  labelOverlays?: SessionHistoryLabelOverlayState
  atomReprs?: SessionHistoryAtomReprOverlayState
}
type SessionFileLabelOverlays = NonNullable<
  SessionFileExternalState['labelOverlays']
>
type SessionFileLabelLevel =
  | SessionFileLabelOverlays['residue']
  | SessionFileLabelOverlays['atom']
type SessionFileAtomReprs = NonNullable<SessionFileExternalState['atomReprs']>
type SessionHistoryModelDelta = {
  ref: string
  label: string
  before: VoraModelSessionSnapshot
  after: VoraModelSessionSnapshot
}
type PerfSnapshot = {
  label: string
  capturedAt: string
  jsHeapUsedSize: number | null
  historyLength: number
  historyIndex: number
  perfStats: ReturnType<
    VoraMolstar['managers']['structure']['getPerfStats']
  > | null
  models: {
    ref: string
    label: string
    visible: boolean
  }[]
}
type SessionHistoryCapturedModelState = {
  ref: string
  label: string
  signature: string
  snapshot: VoraModelSessionSnapshot
}
type AtomColorHistoryCapturedModelState = {
  ref: string
  label: string
  signature: string
  atomColors: VoraModelSessionSnapshot['atomColors']
}
type DeleteHistoryCapturedModelState = {
  ref: string
  label: string
  signature: string
  deleted: VoraModelDeleteHistorySnapshot
}
type PolymerCartoonColorHistoryCapturedModelState = {
  ref: string
  label: string
  signature: string
  polymerCartoonColors: VoraModelSessionSnapshot['polymerCartoonColors']
}
type SessionHistoryBaselineEntry = {
  id: number
  label: string
  detail?: string
  createdAt: number
  kind: 'baseline'
  modelRefs: string[]
  snapshot: SessionHistorySnapshot
  externalState: SessionHistoryExternalState
}
type SessionHistoryDeltaEntry = {
  id: number
  label: string
  detail?: string
  createdAt: number
  kind: 'delta'
  modelRefs: string[]
  deltas: SessionHistoryModelDelta[]
  externalBefore: SessionHistoryExternalState
  externalAfter: SessionHistoryExternalState
}
type AtomColorHistoryEntry = {
  id: number
  label: string
  detail?: string
  createdAt: number
  kind: 'atom-color'
  modelRefs: string[]
  deltas: {
    ref: string
    label: string
    before: VoraModelSessionSnapshot['atomColors']
    after: VoraModelSessionSnapshot['atomColors']
  }[]
}
type DeleteHistoryEntry = {
  id: number
  label: string
  detail?: string
  createdAt: number
  kind: 'delete'
  modelRefs: string[]
  deltas: {
    ref: string
    label: string
    before: VoraModelDeleteHistorySnapshot
    after: VoraModelDeleteHistorySnapshot
  }[]
}
type PolymerCartoonColorHistoryEntry = {
  id: number
  label: string
  detail?: string
  createdAt: number
  kind: 'polymer-color'
  modelRefs: string[]
  deltas: {
    ref: string
    label: string
    before: VoraModelSessionSnapshot['polymerCartoonColors']
    after: VoraModelSessionSnapshot['polymerCartoonColors']
  }[]
}
type SessionHistoryEntry =
  | SessionHistoryBaselineEntry
  | SessionHistoryDeltaEntry
  | DeleteHistoryEntry
  | AtomColorHistoryEntry
  | PolymerCartoonColorHistoryEntry

type SessionHistoryListEntry = SessionHistoryEntry & {
  index: number
  active: boolean
  title: string
  detail: string
}
type SessionFileModelLocator = {
  key: SessionFileModelKey
  entryIndex: number
  modelIndex: number
  entryRef: string
  modelRef: string
}
type SessionFileSerializedSnapshot = {
  modelKeys: SessionFileModelKey[]
  models: {
    key: SessionFileModelKey
    label: string
    snapshot: VoraModelSessionSnapshot
  }[]
}

const MAX_RECENTS = 20
const MAX_SESSION_HISTORY = 50
const READONLY_OVERLAY_CHAIN_THRESHOLD = 30
const READONLY_OVERLAY_RESIDUE_THRESHOLD = 3000
const READONLY_OVERLAY_ATOM_THRESHOLD = 30000

function compareLabelOverlayResidueKey(
  a: SessionHistoryLabelOverlayState['residue'][number],
  b: SessionHistoryLabelOverlayState['residue'][number],
) {
  if (a.structureRef !== b.structureRef) {
    return a.structureRef.localeCompare(b.structureRef)
  }
  if (a.chainId !== b.chainId) {
    return a.chainId.localeCompare(b.chainId)
  }
  return a.authSeqId - b.authSeqId
}

function normalizeLabelOverlayState(
  state: SessionHistoryLabelOverlayState | undefined,
): SessionHistoryLabelOverlayState {
  const normalizeLevel = (
    residues: SessionHistoryLabelOverlayState['residue'] | undefined,
  ) => {
    if (residues == null)
      return [] as SessionHistoryLabelOverlayState['residue']

    const deduped = new Map<
      string,
      SessionHistoryLabelOverlayState['residue'][number]
    >()
    for (const residue of residues) {
      const key = `${residue.structureRef}:${residue.chainId}:${residue.authSeqId}`
      deduped.set(key, {
        structureRef: residue.structureRef,
        chainId: residue.chainId,
        authSeqId: residue.authSeqId,
      })
    }
    return [...deduped.values()].sort(compareLabelOverlayResidueKey)
  }

  return {
    residue: normalizeLevel(state?.residue),
    atom: normalizeLevel(state?.atom),
  }
}

function labelOverlayStateKey(
  state: SessionHistoryLabelOverlayState | undefined,
) {
  const normalized = normalizeLabelOverlayState(state)
  return [
    normalized.residue
      .map(
        (residue) =>
          `${residue.structureRef}:${residue.chainId}:${residue.authSeqId}`,
      )
      .join(','),
    normalized.atom
      .map(
        (residue) =>
          `${residue.structureRef}:${residue.chainId}:${residue.authSeqId}`,
      )
      .join(','),
  ].join('|')
}

function compareAtomReprOverlayEntry(
  a: SessionHistoryAtomReprOverlayState[number],
  b: SessionHistoryAtomReprOverlayState[number],
) {
  if (a.structureRef !== b.structureRef) {
    return a.structureRef.localeCompare(b.structureRef)
  }
  if (a.chainId !== b.chainId) {
    return a.chainId.localeCompare(b.chainId)
  }
  if (a.authSeqId !== b.authSeqId) {
    return a.authSeqId - b.authSeqId
  }

  const reprA = a.repr ?? ''
  const reprB = b.repr ?? ''
  if (reprA !== reprB) return reprA.localeCompare(reprB)

  const colorA = a.color ?? -1
  const colorB = b.color ?? -1
  if (colorA !== colorB) return colorA - colorB

  const colorTargetA = a.colorTarget ?? ''
  const colorTargetB = b.colorTarget ?? ''
  if (colorTargetA !== colorTargetB) {
    return colorTargetA.localeCompare(colorTargetB)
  }

  const hydrogenModeA = a.hydrogenMode ?? ''
  const hydrogenModeB = b.hydrogenMode ?? ''
  return hydrogenModeA.localeCompare(hydrogenModeB)
}

function normalizeAtomReprOverlayState(
  state: SessionHistoryAtomReprOverlayState | undefined,
): SessionHistoryAtomReprOverlayState {
  if (state == null) return [] as SessionHistoryAtomReprOverlayState

  const deduped = new Map<string, SessionHistoryAtomReprOverlayState[number]>()
  for (const residue of state) {
    const key = `${residue.structureRef}:${residue.chainId}:${residue.authSeqId}`
    deduped.set(key, {
      structureRef: residue.structureRef,
      chainId: residue.chainId,
      authSeqId: residue.authSeqId,
      repr: residue.repr,
      color: residue.color,
      colorTarget: residue.colorTarget,
      hydrogenMode: residue.hydrogenMode,
    })
  }

  return [...deduped.values()].sort(compareAtomReprOverlayEntry)
}

function atomReprOverlayStateKey(
  state: SessionHistoryAtomReprOverlayState | undefined,
) {
  return normalizeAtomReprOverlayState(state)
    .map((residue) =>
      [
        residue.structureRef,
        residue.chainId,
        residue.authSeqId,
        residue.repr ?? '',
        residue.color ?? '',
        residue.colorTarget ?? '',
        residue.hydrogenMode ?? '',
      ].join(':'),
    )
    .join('|')
}

function normalizeHistoryLabel(label: string) {
  switch (label) {
    case '현재 상태':
      return 'Current state'
    case '구조 상태 변경':
      return 'Structure set changed'
    case '세션 초기화':
      return 'Session reset'
    case '구조 로드':
      return 'Structure loaded'
    case '모델 표시 전환':
      return 'Toggle model visibility'
    case '모델 표시 범위 확장':
      return 'Expand visible model range'
    case '모델 고정 표시':
      return 'Pin model visibility'
    case '모델 고정 해제':
      return 'Unpin model visibility'
    case '모델 단독 표시':
      return 'Show only model'
    case '모델 첫 행으로 이동':
      return 'Move model to first'
    case '모델 위로 이동':
      return 'Move model up'
    case '모델 아래로 이동':
      return 'Move model down'
    case '모델 마지막 행으로 이동':
      return 'Move model to last'
    case '라벨 끄기':
      return 'Labels off'
    case '라벨 residue':
      return 'Residue labels'
    case '라벨 element':
    case '라벨 atom':
      return 'Element labels'
    case '원자 표현 끄기':
      return 'Atom repr off'
    case '원자 표현 line':
      return 'Atom repr line'
    case '원자 표현 ball-and-stick':
      return 'Atom repr ball-and-stick'
    case '원자 표현 spacefill':
      return 'Atom repr spacefill'
    case '원자 색상 변경':
      return 'Atom color change'
    case '원자 색상 초기화':
      return 'Atom color reset'
    case 'Protein/Nucleic 색상 변경':
      return 'Polymer color change'
    default: {
      const stick = label.match(/^원자 표현 stick \((.+)\)$/)
      if (stick) return `Atom repr stick (${stick[1]})`

      const deletion = label.match(/^삭제 \((atom|residue|chain)\)$/)
      if (deletion) return `Delete (${deletion[1]})`

      const treeModel = label.match(/^트리 모델 (표시|숨김)$/)
      if (treeModel) {
        return `Tree model ${treeModel[1] === '표시' ? 'show' : 'hide'}`
      }

      const treeEntity = label.match(/^트리 엔티티 (표시|숨김)$/)
      if (treeEntity) {
        return `Tree entity ${treeEntity[1] === '표시' ? 'show' : 'hide'}`
      }

      const treeChain = label.match(/^트리 체인 (표시|숨김)$/)
      if (treeChain) {
        return `Tree chain ${treeChain[1] === '표시' ? 'show' : 'hide'}`
      }

      const treeResidue = label.match(/^트리 residue (표시|숨김)$/)
      if (treeResidue) {
        return `Tree residue ${treeResidue[1] === '표시' ? 'show' : 'hide'}`
      }

      return label
    }
  }
}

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
  const sessionHistory = shallowRef<SessionHistoryEntry[]>([])
  const sessionHistoryIndex = shallowRef(-1)
  const historyApplying = shallowRef(false)
  const sessionFileApplying = shallowRef(false)
  const sessionFileHandle = shallowRef<SessionFileHandle | null>(null)
  const sessionFileName = shallowRef<string | null>(null)
  const beforeHistoryActionHandlers = new Set<() => Promise<void> | void>()
  const externalHistoryStateProviders = new Set<
    () => SessionHistoryExternalState | undefined
  >()
  const externalHistoryStateAppliers = new Set<
    (state: SessionHistoryExternalState) => Promise<void> | void
  >()
  let historySequence = 0
  let beforeHistoryActionFlushDepth = 0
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

  function capturePerfSnapshot(label: string): PerfSnapshot {
    const vm = vmRef.value
    const perfMemory =
      typeof performance !== 'undefined' && 'memory' in performance
        ? (performance.memory as { usedJSHeapSize?: number })
        : undefined
    return {
      label,
      capturedAt: new Date().toISOString(),
      jsHeapUsedSize: perfMemory?.usedJSHeapSize ?? null,
      historyLength: sessionHistory.value.length,
      historyIndex: sessionHistoryIndex.value,
      perfStats: vm?.managers.structure.getPerfStats() ?? null,
      models: models.value.map((model) => ({
        ref: model.model.ref,
        label: model.label,
        visible: model.modelVisible,
      })),
    }
  }

  function getHistoryModelSummary(modelRefs: string[]): string {
    const refs = Array.from(new Set(modelRefs)).filter((ref) => ref.length > 0)
    if (refs.length === 0) return 'No model target'

    const labels = refs
      .map(
        (ref) => models.value.find((model) => model.model.ref === ref)?.label,
      )
      .filter((label): label is string => label != null)

    const firstLabel = labels[0]
    if (labels.length === 0)
      return `${refs.length} model${refs.length > 1 ? 's' : ''}`
    if (firstLabel == null) return `${labels.length} models`
    if (labels.length === 1) return firstLabel
    return `${firstLabel} +${labels.length - 1} more`
  }

  function toSessionHistoryListEntry(
    entry: SessionHistoryEntry,
    index: number,
  ): SessionHistoryListEntry {
    return {
      ...entry,
      index,
      active: index === sessionHistoryIndex.value,
      title: normalizeHistoryLabel(entry.label),
      detail: entry.detail ?? getHistoryModelSummary(entry.modelRefs),
    }
  }

  async function measurePerfAction<T>(
    label: string,
    action: () => Promise<T> | T,
  ) {
    const before = capturePerfSnapshot(`${label}:before`)
    const startedAt = performance.now()
    const result = await action()
    const finishedAt = performance.now()
    const after = capturePerfSnapshot(`${label}:after`)

    return {
      label,
      durationMs: finishedAt - startedAt,
      before,
      after,
      jsHeapDelta:
        before.jsHeapUsedSize == null || after.jsHeapUsedSize == null
          ? null
          : after.jsHeapUsedSize - before.jsHeapUsedSize,
      result,
    }
  }

  async function waitForBusyPaint() {
    await nextTick()
    await new Promise<void>((resolve) => {
      setTimeout(() => resolve(), 0)
    })
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => resolve())
    })
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => resolve())
    })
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
      // @ts-expect-error for debugging purpose
      window.vperf = {
        capture: (label = 'manual') =>
          useVoraMolstar().capturePerfSnapshot(label),
        measure: <T>(label: string, action: () => Promise<T> | T) =>
          useVoraMolstar().measurePerfAction(label, action),
      }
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

  function captureSessionSnapshot(): SessionHistorySnapshot {
    const snapshotModels = models.value
      .map((model) => ({
        ref: model.model.ref,
        label: model.label,
        snapshot: model.captureSessionSnapshot(),
      }))
      .sort((a, b) => a.ref.localeCompare(b.ref))

    return {
      modelRefs: snapshotModels.map((model) => model.ref),
      models: snapshotModels,
    }
  }

  function currentModelRefsSignature() {
    return models.value
      .map((model) => model.model.ref)
      .sort((a, b) => a.localeCompare(b))
      .join('|')
  }

  function captureExternalHistoryState(): SessionHistoryExternalState {
    const pinnedRefs = new Set<string>()
    for (const provider of externalHistoryStateProviders) {
      const state = provider()
      if (state == null) continue
      for (const ref of state.pinnedRefs) {
        if (ref.length > 0) pinnedRefs.add(ref)
      }
    }
    return {
      pinnedRefs: [...pinnedRefs].sort((a, b) => a.localeCompare(b)),
      labelOverlays: vmRef.value?.managers.structure.captureLabelOverlayState(),
      atomReprs: vmRef.value?.managers.structure.captureAtomReprOverlayState(),
    }
  }

  function externalHistoryStateKey(state: SessionHistoryExternalState) {
    return `${state.pinnedRefs.join('|')}::${labelOverlayStateKey(
      state.labelOverlays,
    )}::${atomReprOverlayStateKey(state.atomReprs)}`
  }

  async function applyExternalHistoryState(state: SessionHistoryExternalState) {
    for (const apply of externalHistoryStateAppliers) {
      await apply(state)
    }
    if (state.labelOverlays != null) {
      await vmRef.value?.managers.structure.applyLabelOverlayState(
        state.labelOverlays,
      )
    }
    if (state.atomReprs != null) {
      await vmRef.value?.managers.structure.applyAtomReprOverlayState(
        state.atomReprs,
      )
    }
  }

  function makeSessionFileModelKey(entryIndex: number, modelIndex: number) {
    return `${entryIndex}:${modelIndex}`
  }

  function createSessionFileModelLocators() {
    const locators = [] as SessionFileModelLocator[]
    const modelRefToKey = new Map<string, SessionFileModelKey>()
    const modelKeyToRef = new Map<SessionFileModelKey, string>()

    entries.value.forEach((entry, entryIndex) => {
      entry.models.forEach((model, modelIndex) => {
        const key = makeSessionFileModelKey(entryIndex, modelIndex)
        const locator = {
          key,
          entryIndex,
          modelIndex,
          entryRef: entry.data.ref,
          modelRef: model.model.ref,
        } satisfies SessionFileModelLocator

        locators.push(locator)
        modelRefToKey.set(locator.modelRef, key)
        modelKeyToRef.set(key, locator.modelRef)
      })
    })

    return {
      locators,
      modelRefToKey,
      modelKeyToRef,
    }
  }

  function serializeExternalStateForSessionFile(
    state: SessionHistoryExternalState,
    modelRefToKey: Map<string, SessionFileModelKey>,
  ): SessionFileExternalState {
    const serializeLabelLevel = (
      residues: SessionHistoryLabelOverlayState['residue'] | undefined,
    ) =>
      normalizeLabelOverlayState({
        residue: residues ?? [],
        atom: [],
      })
        .residue.map((residue) => {
          const modelKey = modelRefToKey.get(residue.structureRef)
          if (modelKey == null) return null
          return {
            modelKey,
            chainId: residue.chainId,
            authSeqId: residue.authSeqId,
          }
        })
        .filter(
          (residue): residue is NonNullable<typeof residue> => residue != null,
        )

    const atomReprs = normalizeAtomReprOverlayState(state.atomReprs)
      .map((residue) => {
        const modelKey = modelRefToKey.get(residue.structureRef)
        if (modelKey == null) return null
        return {
          modelKey,
          chainId: residue.chainId,
          authSeqId: residue.authSeqId,
          repr: residue.repr,
          color: residue.color,
          colorTarget: residue.colorTarget,
          hydrogenMode: residue.hydrogenMode,
        }
      })
      .filter(
        (residue): residue is NonNullable<typeof residue> => residue != null,
      )

    return {
      pinnedModelKeys: state.pinnedRefs
        .map((ref) => modelRefToKey.get(ref))
        .filter((key): key is SessionFileModelKey => key != null)
        .sort((a, b) => a.localeCompare(b)),
      labelOverlays: {
        residue: serializeLabelLevel(state.labelOverlays?.residue),
        atom: serializeLabelLevel(state.labelOverlays?.atom),
      },
      atomReprs,
    }
  }

  function deserializeExternalStateFromSessionFile(
    state: SessionFileExternalState,
    modelKeyToRef: Map<SessionFileModelKey, string>,
  ): SessionHistoryExternalState {
    const deserializeLabelLevel = (
      residues: SessionFileLabelLevel | undefined,
    ) =>
      (residues ?? [])
        .map((residue: SessionFileLabelLevel[number]) => {
          const structureRef = modelKeyToRef.get(residue.modelKey)
          if (structureRef == null) return null
          return {
            structureRef,
            chainId: residue.chainId,
            authSeqId: residue.authSeqId,
          }
        })
        .filter(
          (residue): residue is NonNullable<typeof residue> => residue != null,
        )

    const atomReprs = (state.atomReprs ?? [])
      .map((residue: SessionFileAtomReprs[number]) => {
        const structureRef = modelKeyToRef.get(residue.modelKey)
        if (structureRef == null) return null
        return {
          structureRef,
          chainId: residue.chainId,
          authSeqId: residue.authSeqId,
          repr: residue.repr,
          color:
            residue.color as SessionHistoryAtomReprOverlayState[number]['color'],
          colorTarget: residue.colorTarget,
          hydrogenMode: residue.hydrogenMode,
        }
      })
      .filter(
        (residue): residue is NonNullable<typeof residue> => residue != null,
      )

    return {
      pinnedRefs: state.pinnedModelKeys
        .map((key) => modelKeyToRef.get(key))
        .filter((ref): ref is string => ref != null)
        .sort((a, b) => a.localeCompare(b)),
      labelOverlays: normalizeLabelOverlayState({
        residue: deserializeLabelLevel(state.labelOverlays?.residue),
        atom: deserializeLabelLevel(state.labelOverlays?.atom),
      }),
      atomReprs: normalizeAtomReprOverlayState(atomReprs),
    }
  }

  function serializeSnapshotForSessionFile(
    snapshot: SessionHistorySnapshot,
    modelRefToKey: Map<string, SessionFileModelKey>,
  ) {
    return {
      modelKeys: snapshot.modelRefs
        .map((ref) => modelRefToKey.get(ref))
        .filter((key): key is SessionFileModelKey => key != null),
      models: snapshot.models
        .map((model) => {
          const key = modelRefToKey.get(model.ref)
          if (key == null) return null
          return {
            key,
            label: model.label,
            snapshot: model.snapshot,
          }
        })
        .filter(
          (model): model is SessionFileSerializedSnapshot['models'][number] =>
            model != null,
        ),
    }
  }

  function deserializeSnapshotFromSessionFile(
    snapshot: SessionFileSerializedSnapshot,
    modelKeyToRef: Map<SessionFileModelKey, string>,
  ): SessionHistorySnapshot {
    const models = snapshot.models
      .map((model) => {
        const ref = modelKeyToRef.get(model.key)
        if (ref == null) return null
        return {
          ref,
          label: model.label,
          snapshot: model.snapshot,
        }
      })
      .filter(
        (model): model is SessionHistorySnapshot['models'][number] =>
          model != null,
      )

    return {
      modelRefs: snapshot.modelKeys
        .map((key) => modelKeyToRef.get(key))
        .filter((ref): ref is string => ref != null),
      models,
    }
  }

  function serializeSessionHistoryEntryForSessionFile(
    entry: SessionHistoryEntry,
    modelRefToKey: Map<string, SessionFileModelKey>,
  ): SessionFileHistoryEntry | null {
    switch (entry.kind) {
      case 'baseline':
        return {
          ...entry,
          modelKeys: entry.modelRefs
            .map((ref) => modelRefToKey.get(ref))
            .filter((key): key is SessionFileModelKey => key != null),
          snapshot: serializeSnapshotForSessionFile(
            entry.snapshot,
            modelRefToKey,
          ),
          externalState: serializeExternalStateForSessionFile(
            entry.externalState,
            modelRefToKey,
          ),
        }
      case 'delta':
        return {
          ...entry,
          modelKeys: entry.modelRefs
            .map((ref) => modelRefToKey.get(ref))
            .filter((key): key is SessionFileModelKey => key != null),
          deltas: entry.deltas
            .map((delta) => {
              const key = modelRefToKey.get(delta.ref)
              if (key == null) return null
              return {
                key,
                label: delta.label,
                before: delta.before,
                after: delta.after,
              }
            })
            .filter(
              (delta): delta is NonNullable<typeof delta> => delta != null,
            ),
          externalBefore: serializeExternalStateForSessionFile(
            entry.externalBefore,
            modelRefToKey,
          ),
          externalAfter: serializeExternalStateForSessionFile(
            entry.externalAfter,
            modelRefToKey,
          ),
        }
      case 'atom-color':
        return {
          ...entry,
          modelKeys: entry.modelRefs
            .map((ref) => modelRefToKey.get(ref))
            .filter((key): key is SessionFileModelKey => key != null),
          deltas: entry.deltas
            .map((delta) => {
              const key = modelRefToKey.get(delta.ref)
              if (key == null) return null
              return {
                key,
                label: delta.label,
                before: delta.before,
                after: delta.after,
              }
            })
            .filter(
              (delta): delta is NonNullable<typeof delta> => delta != null,
            ),
        }
      case 'delete':
        return {
          ...entry,
          modelKeys: entry.modelRefs
            .map((ref) => modelRefToKey.get(ref))
            .filter((key): key is SessionFileModelKey => key != null),
          deltas: entry.deltas
            .map((delta) => {
              const key = modelRefToKey.get(delta.ref)
              if (key == null) return null
              return {
                key,
                label: delta.label,
                before: delta.before,
                after: delta.after,
              }
            })
            .filter(
              (delta): delta is NonNullable<typeof delta> => delta != null,
            ),
        }
      case 'polymer-color':
        return {
          ...entry,
          modelKeys: entry.modelRefs
            .map((ref) => modelRefToKey.get(ref))
            .filter((key): key is SessionFileModelKey => key != null),
          deltas: entry.deltas
            .map((delta) => {
              const key = modelRefToKey.get(delta.ref)
              if (key == null) return null
              return {
                key,
                label: delta.label,
                before: delta.before,
                after: delta.after,
              }
            })
            .filter(
              (delta): delta is NonNullable<typeof delta> => delta != null,
            ),
        }
    }
  }

  function deserializeSessionHistoryEntryFromSessionFile(
    entry: SessionFileHistoryEntry,
    modelKeyToRef: Map<SessionFileModelKey, string>,
  ): SessionHistoryEntry {
    switch (entry.kind) {
      case 'baseline':
        return {
          ...entry,
          modelRefs: entry.modelKeys
            .map((key) => modelKeyToRef.get(key))
            .filter((ref): ref is string => ref != null),
          snapshot: deserializeSnapshotFromSessionFile(
            entry.snapshot,
            modelKeyToRef,
          ),
          externalState: deserializeExternalStateFromSessionFile(
            entry.externalState,
            modelKeyToRef,
          ),
        }
      case 'delta':
        return {
          ...entry,
          modelRefs: entry.modelKeys
            .map((key) => modelKeyToRef.get(key))
            .filter((ref): ref is string => ref != null),
          deltas: entry.deltas
            .map((delta) => {
              const ref = modelKeyToRef.get(delta.key)
              if (ref == null) return null
              return {
                ref,
                label: delta.label,
                before: delta.before,
                after: delta.after,
              }
            })
            .filter(
              (delta): delta is NonNullable<typeof delta> => delta != null,
            ),
          externalBefore: deserializeExternalStateFromSessionFile(
            entry.externalBefore,
            modelKeyToRef,
          ),
          externalAfter: deserializeExternalStateFromSessionFile(
            entry.externalAfter,
            modelKeyToRef,
          ),
        }
      case 'atom-color':
        return {
          ...entry,
          modelRefs: entry.modelKeys
            .map((key) => modelKeyToRef.get(key))
            .filter((ref): ref is string => ref != null),
          deltas: entry.deltas
            .map((delta) => {
              const ref = modelKeyToRef.get(delta.key)
              if (ref == null) return null
              return {
                ref,
                label: delta.label,
                before: delta.before,
                after: delta.after,
              }
            })
            .filter(
              (delta): delta is NonNullable<typeof delta> => delta != null,
            ),
        }
      case 'delete':
        return {
          ...entry,
          modelRefs: entry.modelKeys
            .map((key) => modelKeyToRef.get(key))
            .filter((ref): ref is string => ref != null),
          deltas: entry.deltas
            .map((delta) => {
              const ref = modelKeyToRef.get(delta.key)
              if (ref == null) return null
              return {
                ref,
                label: delta.label,
                before: delta.before,
                after: delta.after,
              }
            })
            .filter(
              (delta): delta is NonNullable<typeof delta> => delta != null,
            ),
        }
      case 'polymer-color':
        return {
          ...entry,
          modelRefs: entry.modelKeys
            .map((key) => modelKeyToRef.get(key))
            .filter((ref): ref is string => ref != null),
          deltas: entry.deltas
            .map((delta) => {
              const ref = modelKeyToRef.get(delta.key)
              if (ref == null) return null
              return {
                ref,
                label: delta.label,
                before: delta.before,
                after: delta.after,
              }
            })
            .filter(
              (delta): delta is NonNullable<typeof delta> => delta != null,
            ),
        }
    }
  }

  function resolveHistoryTargetModels(options?: {
    modelRefs?: string[] | (() => string[])
  }) {
    const refs =
      typeof options?.modelRefs === 'function'
        ? options.modelRefs()
        : options?.modelRefs
    if (refs == null || refs.length === 0) return models.value

    const refsSet = new Set(refs)
    return models.value.filter((model) => refsSet.has(model.model.ref))
  }

  function captureModelHistoryStates(
    targetModels: typeof models.value,
  ): SessionHistoryCapturedModelState[] {
    return targetModels.map((model) => ({
      ref: model.model.ref,
      label: model.label,
      signature: model.captureSessionSignature(),
      snapshot: model.captureSessionSnapshot(),
    }))
  }

  function captureAtomColorHistoryStates(
    targetModels: typeof models.value,
  ): AtomColorHistoryCapturedModelState[] {
    return targetModels.map((model) => ({
      ref: model.model.ref,
      label: model.label,
      signature: model.captureAtomColorHistorySignature(),
      atomColors: model.captureAtomColorHistorySnapshot(),
    }))
  }

  function captureDeleteHistoryStates(
    targetModels: typeof models.value,
  ): DeleteHistoryCapturedModelState[] {
    return targetModels.map((model) => ({
      ref: model.model.ref,
      label: model.label,
      signature: model.captureDeleteHistorySignature(),
      deleted: model.captureDeleteHistorySnapshot(),
    }))
  }

  function capturePolymerCartoonColorHistoryStates(
    targetModels: typeof models.value,
  ): PolymerCartoonColorHistoryCapturedModelState[] {
    return targetModels.map((model) => ({
      ref: model.model.ref,
      label: model.label,
      signature: model.capturePolymerCartoonColorHistorySignature(),
      polymerCartoonColors: model.capturePolymerCartoonColorHistorySnapshot(),
    }))
  }

  function trimSessionHistory(entries: SessionHistoryEntry[]) {
    if (entries.length <= MAX_SESSION_HISTORY) return entries
    const baseline = entries[0]
    if (baseline == null) return entries.slice(-MAX_SESSION_HISTORY)
    return [baseline, ...entries.slice(-(MAX_SESSION_HISTORY - 1))]
  }

  function rebaseSessionHistory(label = '현재 상태') {
    if (vmRef.value == null) {
      sessionHistory.value = []
      sessionHistoryIndex.value = -1
      return
    }

    const snapshot = captureSessionSnapshot()
    sessionHistory.value = [
      {
        id: ++historySequence,
        label: normalizeHistoryLabel(label),
        createdAt: Date.now(),
        kind: 'baseline',
        modelRefs: snapshot.modelRefs,
        snapshot,
        externalState: captureExternalHistoryState(),
      },
    ]
    sessionHistoryIndex.value = 0
  }

  async function withSessionHistory<T>(
    label: string,
    action: () => Promise<T> | T,
    options?: {
      force?: boolean
      showBusy?: boolean
      modelRefs?: string[] | (() => string[])
      beforeStates?: SessionHistoryCapturedModelState[]
      detail?: string | (() => string)
    },
  ) {
    if (vmRef.value == null || historyApplying.value) return action()
    const endBusy = options?.showBusy === true ? beginIncludeBusy() : undefined

    try {
      if (options?.showBusy === true) {
        await waitForBusyPaint()
      }
      if (beforeHistoryActionFlushDepth === 0) {
        await flushBeforeHistoryActions()
      }
      const targetModelsBefore = resolveHistoryTargetModels(options)
      const beforeStates =
        options?.beforeStates ?? captureModelHistoryStates(targetModelsBefore)
      const externalBefore = captureExternalHistoryState()
      const beforeRefsSignature = currentModelRefsSignature()
      const result = await action()
      const afterRefsSignature = currentModelRefsSignature()

      if (beforeRefsSignature !== afterRefsSignature) {
        rebaseSessionHistory('구조 상태 변경')
        return result
      }

      const afterStates = captureModelHistoryStates(
        resolveHistoryTargetModels({
          modelRefs: beforeStates.map((state) => state.ref),
        }),
      )
      const afterByRef = new Map(
        afterStates.map((state) => [state.ref, state] as const),
      )
      const deltas = beforeStates
        .map((before) => {
          const after = afterByRef.get(before.ref)
          if (after == null) return null
          if (before.signature === after.signature) return null
          return {
            ref: before.ref,
            label: after.label,
            before: before.snapshot,
            after: after.snapshot,
          } satisfies SessionHistoryModelDelta
        })
        .filter((delta) => delta != null)
      const externalAfter = captureExternalHistoryState()

      if (
        deltas.length === 0 &&
        externalHistoryStateKey(externalBefore) ===
          externalHistoryStateKey(externalAfter) &&
        !options?.force
      ) {
        return result
      }

      const nextEntries = trimSessionHistory(
        sessionHistory.value.slice(0, sessionHistoryIndex.value + 1).concat({
          id: ++historySequence,
          label: normalizeHistoryLabel(label),
          detail:
            typeof options?.detail === 'function'
              ? options.detail()
              : options?.detail,
          createdAt: Date.now(),
          kind: 'delta',
          modelRefs:
            afterRefsSignature.length === 0
              ? []
              : afterRefsSignature.split('|'),
          deltas,
          externalBefore,
          externalAfter,
        }),
      )

      sessionHistory.value = nextEntries
      sessionHistoryIndex.value = nextEntries.length - 1
      return result
    } finally {
      endBusy?.()
    }
  }

  function pushAtomColorSessionHistory(
    label: string,
    beforeStates: AtomColorHistoryCapturedModelState[],
    options?: {
      detail?: string
    },
  ) {
    if (vmRef.value == null || historyApplying.value) return false

    const afterStates = captureAtomColorHistoryStates(
      resolveHistoryTargetModels({
        modelRefs: beforeStates.map((state) => state.ref),
      }),
    )
    const afterByRef = new Map(
      afterStates.map((state) => [state.ref, state] as const),
    )
    const deltas = beforeStates
      .map((before) => {
        const after = afterByRef.get(before.ref)
        if (after == null) return null
        if (before.signature === after.signature) return null
        return {
          ref: before.ref,
          label: after.label,
          before: before.atomColors,
          after: after.atomColors,
        }
      })
      .filter((delta) => delta != null)

    if (deltas.length === 0) return false

    const nextEntries = trimSessionHistory(
      sessionHistory.value.slice(0, sessionHistoryIndex.value + 1).concat({
        id: ++historySequence,
        label: normalizeHistoryLabel(label),
        detail: options?.detail,
        createdAt: Date.now(),
        kind: 'atom-color',
        modelRefs: currentModelRefsSignature()
          .split('|')
          .filter((ref) => ref.length > 0),
        deltas,
      }),
    )

    sessionHistory.value = nextEntries
    sessionHistoryIndex.value = nextEntries.length - 1
    return true
  }

  function pushDeleteSessionHistory(
    label: string,
    beforeStates: DeleteHistoryCapturedModelState[],
    options?: {
      detail?: string
    },
  ) {
    if (vmRef.value == null || historyApplying.value) return false

    const afterStates = captureDeleteHistoryStates(
      resolveHistoryTargetModels({
        modelRefs: beforeStates.map((state) => state.ref),
      }),
    )
    const afterByRef = new Map(
      afterStates.map((state) => [state.ref, state] as const),
    )
    const deltas = beforeStates
      .map((before) => {
        const after = afterByRef.get(before.ref)
        if (after == null) return null
        if (before.signature === after.signature) return null
        return {
          ref: before.ref,
          label: after.label,
          before: before.deleted,
          after: after.deleted,
        }
      })
      .filter((delta) => delta != null)

    if (deltas.length === 0) return false

    const nextEntries = trimSessionHistory(
      sessionHistory.value.slice(0, sessionHistoryIndex.value + 1).concat({
        id: ++historySequence,
        label: normalizeHistoryLabel(label),
        detail: options?.detail,
        createdAt: Date.now(),
        kind: 'delete',
        modelRefs: currentModelRefsSignature()
          .split('|')
          .filter((ref) => ref.length > 0),
        deltas,
      }),
    )

    sessionHistory.value = nextEntries
    sessionHistoryIndex.value = nextEntries.length - 1
    return true
  }

  function pushPolymerCartoonColorSessionHistory(
    label: string,
    beforeStates: PolymerCartoonColorHistoryCapturedModelState[],
    options?: {
      detail?: string
    },
  ) {
    if (vmRef.value == null || historyApplying.value) return false

    const afterStates = capturePolymerCartoonColorHistoryStates(
      resolveHistoryTargetModels({
        modelRefs: beforeStates.map((state) => state.ref),
      }),
    )
    const afterByRef = new Map(
      afterStates.map((state) => [state.ref, state] as const),
    )
    const deltas = beforeStates
      .map((before) => {
        const after = afterByRef.get(before.ref)
        if (after == null) return null
        if (before.signature === after.signature) return null
        return {
          ref: before.ref,
          label: after.label,
          before: before.polymerCartoonColors,
          after: after.polymerCartoonColors,
        }
      })
      .filter((delta) => delta != null)

    if (deltas.length === 0) return false

    const nextEntries = trimSessionHistory(
      sessionHistory.value.slice(0, sessionHistoryIndex.value + 1).concat({
        id: ++historySequence,
        label: normalizeHistoryLabel(label),
        detail: options?.detail,
        createdAt: Date.now(),
        kind: 'polymer-color',
        modelRefs: currentModelRefsSignature()
          .split('|')
          .filter((ref) => ref.length > 0),
        deltas,
      }),
    )

    sessionHistory.value = nextEntries
    sessionHistoryIndex.value = nextEntries.length - 1
    return true
  }

  const canUndoSessionHistory = computed(() => sessionHistoryIndex.value > 0)
  const canRedoSessionHistory = computed(
    () =>
      sessionHistoryIndex.value >= 0 &&
      sessionHistoryIndex.value < sessionHistory.value.length - 1,
  )

  async function applySessionHistoryIndex(nextIndex: number) {
    const vm = vmRef.value
    if (vm == null) return false
    const endBusy = beginIncludeBusy()

    try {
      await waitForBusyPaint()
      if (beforeHistoryActionFlushDepth === 0) {
        await flushBeforeHistoryActions()
      }

      const entry = sessionHistory.value[nextIndex]
      if (entry == null) {
        return false
      }

      const baseline = sessionHistory.value[0]
      const expectedRefsSignature =
        baseline == null
          ? ''
          : [...baseline.modelRefs].sort((a, b) => a.localeCompare(b)).join('|')
      if (currentModelRefsSignature() !== expectedRefsSignature) {
        rebaseSessionHistory('구조 상태 변경')
        return false
      }

      historyApplying.value = true
      vm.managers.interaction.clearSelections()
      const modelsByRef = new Map(
        models.value.map((model) => [model.model.ref, model] as const),
      )

      const applySnapshots = async (
        snapshots: {
          ref: string
          snapshot: VoraModelSessionSnapshot
        }[],
      ) => {
        for (const modelSnapshot of snapshots) {
          const model = modelsByRef.get(modelSnapshot.ref)
          if (model == null) continue
          await model.applySessionSnapshot(modelSnapshot.snapshot, {
            emitChanged: false,
          })
          if (typeof window !== 'undefined' && 'scheduler' in window) {
            // @ts-expect-error scheduler typing is not available in TS lib yet
            await window.scheduler.yield()
          } else {
            await Promise.resolve()
          }
        }
      }

      if (nextIndex > sessionHistoryIndex.value) {
        for (
          let index = sessionHistoryIndex.value + 1;
          index <= nextIndex;
          index += 1
        ) {
          const step = sessionHistory.value[index]
          if (step?.kind === 'delta') {
            await applySnapshots(
              step.deltas.map((delta) => ({
                ref: delta.ref,
                snapshot: delta.after,
              })),
            )
            await applyExternalHistoryState(step.externalAfter)
            continue
          }
          if (step?.kind === 'atom-color') {
            for (const delta of step.deltas) {
              const model = modelsByRef.get(delta.ref)
              if (model == null) continue
              await model.applyAtomColorHistorySnapshot(delta.after, {
                emitChanged: false,
              })
              if (typeof window !== 'undefined' && 'scheduler' in window) {
                // @ts-expect-error scheduler typing is not available in TS lib yet
                await window.scheduler.yield()
              } else {
                await Promise.resolve()
              }
            }
          }
          if (step?.kind === 'delete') {
            for (const delta of step.deltas) {
              const model = modelsByRef.get(delta.ref)
              if (model == null) continue
              await model.applyDeleteHistorySnapshot(delta.after, {
                emitChanged: false,
              })
              if (typeof window !== 'undefined' && 'scheduler' in window) {
                // @ts-expect-error scheduler typing is not available in TS lib yet
                await window.scheduler.yield()
              } else {
                await Promise.resolve()
              }
            }
          }
          if (step?.kind === 'polymer-color') {
            for (const delta of step.deltas) {
              const model = modelsByRef.get(delta.ref)
              if (model == null) continue
              await model.applyPolymerCartoonColorHistorySnapshot(delta.after, {
                emitChanged: false,
              })
              if (typeof window !== 'undefined' && 'scheduler' in window) {
                // @ts-expect-error scheduler typing is not available in TS lib yet
                await window.scheduler.yield()
              } else {
                await Promise.resolve()
              }
            }
          }
        }
      } else {
        for (
          let index = sessionHistoryIndex.value;
          index > nextIndex;
          index -= 1
        ) {
          const step = sessionHistory.value[index]
          if (step?.kind === 'delta') {
            await applySnapshots(
              step.deltas.map((delta) => ({
                ref: delta.ref,
                snapshot: delta.before,
              })),
            )
            await applyExternalHistoryState(step.externalBefore)
            continue
          }
          if (step?.kind === 'atom-color') {
            for (const delta of step.deltas) {
              const model = modelsByRef.get(delta.ref)
              if (model == null) continue
              await model.applyAtomColorHistorySnapshot(delta.before, {
                emitChanged: false,
              })
              if (typeof window !== 'undefined' && 'scheduler' in window) {
                // @ts-expect-error scheduler typing is not available in TS lib yet
                await window.scheduler.yield()
              } else {
                await Promise.resolve()
              }
            }
          }
          if (step?.kind === 'delete') {
            for (const delta of step.deltas) {
              const model = modelsByRef.get(delta.ref)
              if (model == null) continue
              await model.applyDeleteHistorySnapshot(delta.before, {
                emitChanged: false,
              })
              if (typeof window !== 'undefined' && 'scheduler' in window) {
                // @ts-expect-error scheduler typing is not available in TS lib yet
                await window.scheduler.yield()
              } else {
                await Promise.resolve()
              }
            }
          }
          if (step?.kind === 'polymer-color') {
            for (const delta of step.deltas) {
              const model = modelsByRef.get(delta.ref)
              if (model == null) continue
              await model.applyPolymerCartoonColorHistorySnapshot(
                delta.before,
                {
                  emitChanged: false,
                },
              )
              if (typeof window !== 'undefined' && 'scheduler' in window) {
                // @ts-expect-error scheduler typing is not available in TS lib yet
                await window.scheduler.yield()
              } else {
                await Promise.resolve()
              }
            }
          }
        }
      }

      preferredDeleteScope.value = null
      vm.managers.structure.changed.next({ reason: 'structure' })
      sessionHistoryIndex.value = nextIndex
      return true
    } finally {
      endBusy()
      historyApplying.value = false
    }
  }

  async function undoSessionHistory() {
    if (!canUndoSessionHistory.value) return false
    return applySessionHistoryIndex(sessionHistoryIndex.value - 1)
  }

  async function redoSessionHistory() {
    if (!canRedoSessionHistory.value) return false
    return applySessionHistoryIndex(sessionHistoryIndex.value + 1)
  }

  async function flushBeforeHistoryActions() {
    if (beforeHistoryActionHandlers.size === 0) return

    beforeHistoryActionFlushDepth += 1
    try {
      for (const handler of beforeHistoryActionHandlers) {
        await handler()
      }
    } finally {
      beforeHistoryActionFlushDepth = Math.max(
        0,
        beforeHistoryActionFlushDepth - 1,
      )
    }
  }

  function registerBeforeHistoryAction(handler: () => Promise<void> | void) {
    beforeHistoryActionHandlers.add(handler)
    return () => {
      beforeHistoryActionHandlers.delete(handler)
    }
  }

  function registerExternalHistoryState(
    provider: () => SessionHistoryExternalState | undefined,
    apply: (state: SessionHistoryExternalState) => Promise<void> | void,
  ) {
    externalHistoryStateProviders.add(provider)
    externalHistoryStateAppliers.add(apply)
    return () => {
      externalHistoryStateProviders.delete(provider)
      externalHistoryStateAppliers.delete(apply)
    }
  }

  async function clearLoadedEntries() {
    const vm = vmRef.value
    if (vm == null) return
    const currentEntries = vm.managers.structure.entries.slice()
    if (currentEntries.length === 0) return
    await vm.cmd.deleteObjects(currentEntries.map((entry) => entry.data))
  }

  async function pickSessionFile() {
    return openSessionFileWithPicker()
  }

  async function captureSessionFilePayload(): Promise<VoraSessionFilePayload> {
    await flushBeforeHistoryActions()

    const { modelRefToKey } = createSessionFileModelLocators()

    const payloadEntries = await Promise.all(
      entries.value.map(async (entry, entryIndex) => {
        const file = entry.dataFile
        const dataBase64 = arrayBufferToBase64(await file.arrayBuffer())

        return {
          entryKey: `entry:${entryIndex}`,
          label: entry.label,
          format: entry.format,
          filename: file.name,
          dataBase64,
          models: entry.models.map((model, modelIndex) => ({
            key: makeSessionFileModelKey(entryIndex, modelIndex),
            label: model.label,
            metadata: {
              stars: model.metadata.stars,
              memo: model.metadata.memo,
            },
            snapshot: model.captureSessionSnapshot(),
          })),
        }
      }),
    )

    return {
      version: 1,
      savedAt: new Date().toISOString(),
      app: {
        name: 'VORA',
        feature: 'session-file',
      },
      entries: payloadEntries,
      externalState: serializeExternalStateForSessionFile(
        captureExternalHistoryState(),
        modelRefToKey,
      ),
      history: {
        entries: sessionHistory.value
          .map((entry) =>
            serializeSessionHistoryEntryForSessionFile(entry, modelRefToKey),
          )
          .filter((entry): entry is SessionFileHistoryEntry => entry != null),
        index: sessionHistoryIndex.value,
      },
    }
  }

  async function exportSessionFile(options?: {
    password?: string
    filename?: string
    encryptionMode?: SessionFileEncryptionMode
    overwrite?: boolean
  }) {
    const payload = await captureSessionFilePayload()
    const password =
      options?.encryptionMode === 'password' ? options.password : undefined
    const blob = await createSessionFileBlob(payload, {
      password,
    })
    const nextFilename =
      options?.filename?.trim() || buildDefaultSessionFilename()
    if (options?.overwrite && sessionFileHandle.value != null) {
      await overwriteSessionFile(sessionFileHandle.value, blob)
      sessionFileName.value = sessionFileHandle.value.name
      return sessionFileHandle.value.name
    }

    if (supportsFileSystemAccessApi()) {
      try {
        const handle = await saveSessionFileWithPicker(blob, nextFilename)
        sessionFileHandle.value = handle
        sessionFileName.value = handle.name
        return handle.name
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          throw new Error('Session file save was canceled.')
        }
      }
    }

    downloadBlob(blob, nextFilename)
    sessionFileHandle.value = null
    sessionFileName.value = nextFilename
    return nextFilename
  }

  async function importSessionFile(
    file: File,
    options?: {
      password?: string
      fileHandle?: SessionFileHandle | null
    },
  ) {
    const vm = vmRef.value
    if (vm == null) {
      throw new Error('Plugin is not initialized.')
    }

    const payload = await readSessionFile(file, {
      password: options?.password,
    })
    if (payload.version !== 1) {
      throw new Error('Unsupported session file version.')
    }

    sessionFileApplying.value = true

    try {
      await flushBeforeHistoryActions()
      await clearLoadedEntries()

      sessionHistory.value = []
      sessionHistoryIndex.value = -1
      historySequence = 0

      const loadedEntries = [] as VoraStructureEntry[]
      for (const savedEntry of payload.entries) {
        const fileBytes = base64ToUint8Array(savedEntry.dataBase64)
        const restoredFile = new File([fileBytes], savedEntry.filename, {
          type:
            savedEntry.format === 'mmcif'
              ? 'chemical/x-mmcif'
              : savedEntry.format === 'pdb'
                ? 'chemical/x-pdb'
                : 'chemical/x-mdl-sdfile',
        })
        const entry = await addDataFromFile(restoredFile)
        if (entry == null) {
          throw new Error(`Failed to load file: ${savedEntry.filename}`)
        }
        loadedEntries.push(entry)
      }

      const modelKeyToRef = new Map<SessionFileModelKey, string>()

      payload.entries.forEach((savedEntry, entryIndex) => {
        const loadedEntry = loadedEntries[entryIndex]
        if (loadedEntry == null) return

        if (loadedEntry.label !== savedEntry.label) {
          loadedEntry.rename(savedEntry.label)
        }

        savedEntry.models.forEach((savedModel, modelIndex) => {
          const loadedModel = loadedEntry.models[modelIndex]
          if (loadedModel == null) return

          modelKeyToRef.set(savedModel.key, loadedModel.model.ref)

          if (loadedModel.label !== savedModel.label) {
            loadedModel.rename(savedModel.label)
          }
          loadedModel.metadata.stars = savedModel.metadata.stars
          loadedModel.metadata.memo = savedModel.metadata.memo
        })
      })

      for (const [entryIndex, savedEntry] of payload.entries.entries()) {
        const loadedEntry = loadedEntries[entryIndex]
        if (loadedEntry == null) continue

        for (const [modelIndex, savedModel] of savedEntry.models.entries()) {
          const loadedModel = loadedEntry.models[modelIndex]
          if (loadedModel == null) continue
          await loadedModel.applySessionSnapshot(savedModel.snapshot, {
            emitChanged: false,
          })
        }
      }

      await applyExternalHistoryState(
        deserializeExternalStateFromSessionFile(
          payload.externalState,
          modelKeyToRef,
        ),
      )

      sessionHistory.value = payload.history.entries.map((entry) =>
        deserializeSessionHistoryEntryFromSessionFile(entry, modelKeyToRef),
      )
      sessionHistoryIndex.value =
        sessionHistory.value.length === 0
          ? -1
          : Math.min(
              Math.max(payload.history.index, 0),
              sessionHistory.value.length - 1,
            )
      historySequence = sessionHistory.value.reduce(
        (max, entry) => Math.max(max, entry.id),
        0,
      )
      sessionFileHandle.value = options?.fileHandle ?? null
      sessionFileName.value = options?.fileHandle?.name ?? file.name
      preferredDeleteScope.value = null
      vm.managers.structure.changed.next({ reason: 'structure' })
      vm.plugin.canvas3d?.requestDraw()
    } finally {
      sessionFileApplying.value = false
    }
  }

  const sessionHistoryEntries = computed<SessionHistoryListEntry[]>(() =>
    sessionHistory.value.map((entry, index) =>
      toSessionHistoryListEntry(entry, index),
    ),
  )

  const includedModels = computed(() =>
    models.value.filter((m) => m.modelVisible),
  )

  function getDeleteScopeFromGranularity(): DeleteScope {
    const granularity =
      vmRef.value?.plugin.managers.interactivity.props.granularity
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

  function hasVisibleStructureCompat(model: (typeof models.value)[number]) {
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
    const entryRefsToDelete = new Set(
      entriesToDelete.map((entry) => entry.data.ref),
    )

    const modelsToHide = allEntries
      .flatMap((entry) => entry.models)
      .filter((model) => !hasVisibleStructureCompat(model))
      .filter((model) => model.modelVisible)
      .filter((model) => !entryRefsToDelete.has(model.entry.data.ref))

    for (const model of modelsToHide) {
      await model.setModelVisibility(false, { emitChanged: false })
    }

    const fullyDeletedModels = entriesToDelete.flatMap((entry) => entry.models)
    const targetModelsToHide = [...modelsToHide, ...fullyDeletedModels].filter(
      (model, index, source) =>
        source.findIndex(
          (candidate) => candidate.model.ref === model.model.ref,
        ) === index,
    )

    for (const model of targetModelsToHide) {
      await model.setModelVisibility(false, {
        emitChanged: false,
        preferFastHide: true,
      })
    }

    if (targetModelsToHide.length > 0) {
      vm.managers.structure.changed.next({ reason: 'soft-delete' })
    }
  }

  async function deleteSelectedTargets(scope: DeleteScope | 'auto' = 'auto') {
    const vm = vmRef.value
    if (vm == null) return 0
    if (!vm.managers.interaction.anySelection.value) return 0

    const targetScope =
      scope === 'auto'
        ? (preferredDeleteScope.value ?? getDeleteScopeFromGranularity())
        : scope
    const targetModels = includedModels.value.filter((model) => {
      switch (targetScope) {
        case 'chain':
        case 'residue':
          return model.selection.state !== 'none'
        case 'atom':
          return model.selection.state !== 'none'
      }
    })
    if (targetModels.length === 0) return 0
    const endBusy = beginIncludeBusy()
    try {
      await waitForBusyPaint()
      const beforeStates = captureDeleteHistoryStates(targetModels)
      vm.managers.interaction.clearHighlights()
      vm.managers.interaction.clearEveryMarks()
      await waitForBusyPaint()
      const hasScheduler = 'scheduler' in window
      const BATCH_SIZE = 1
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
      await vm.managers.structure.reapplyAtomRepresentations()
      await vm.managers.structure.reapplyLabels()
      vm.managers.interaction.clearSelections()
      preferredDeleteScope.value = null
      vm.managers.structure.changed.next({ reason: 'soft-delete' })
      pushDeleteSessionHistory(`삭제 (${targetScope})`, beforeStates, {
        detail: `${targetModels[0]?.label ?? 'Selection'}${targetModels.length > 1 ? ` +${targetModels.length - 1} more` : ''} / ${targetScope}`,
      })
    } finally {
      endBusy()
    }
    return targetModels.length
  }

  const modelMemoryCosts = computed(() =>
    includedModels.value.map((model) => {
      const proteinChains = model.protein.chains.size
      const proteinResidues = [...model.protein.chains.values()].reduce(
        (sum, chain) => sum + chain.residues.length,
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
      .reduce((sum, chain) => sum + chain.residues.length, 0)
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

  watch(
    () =>
      models.value
        .map((model) => model.model.ref)
        .sort()
        .join('|'),
    (signature, previous) => {
      if (historyApplying.value || sessionFileApplying.value) return
      if (vmRef.value == null) return
      if (signature === previous && sessionHistory.value.length > 0) return

      rebaseSessionHistory(signature.length === 0 ? '세션 초기화' : '구조 로드')
    },
    { immediate: true },
  )

  return {
    vm: vmRef,
    includeBusy,
    beginIncludeBusy,
    capturePerfSnapshot,
    measurePerfAction,
    setVM,
    whenVMReady,
    addDataFromFile,
    addDataFromUrl,
    addDataFromRCSB,
    recents,
    entries,
    models,
    includedModels,
    sessionHistoryEntries,
    sessionHistoryIndex,
    canUndoSessionHistory,
    canRedoSessionHistory,
    registerBeforeHistoryAction,
    registerExternalHistoryState,
    withSessionHistory,
    captureSessionFilePayload,
    pickSessionFile,
    exportSessionFile,
    importSessionFile,
    supportsSessionFileOverwrite: computed(
      () => supportsFileSystemAccessApi() && sessionFileHandle.value != null,
    ),
    supportsSessionFileFilePicker: computed(() =>
      supportsFileSystemAccessApi(),
    ),
    sessionFileName,
    pushDeleteSessionHistory,
    pushAtomColorSessionHistory,
    pushPolymerCartoonColorSessionHistory,
    undoSessionHistory,
    redoSessionHistory,
    goToSessionHistory: applySessionHistoryIndex,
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
