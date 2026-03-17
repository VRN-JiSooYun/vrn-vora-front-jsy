import type { Component, Model, Representation, Residue, Structure } from '../../types'
import type { VoraMolstar } from '../../VoraMolstar'
import { VoraIonEntity } from './Ion'
import { VoraLigandEntity } from './Ligand'
import { VoraLipidEntity } from './Lipid'
import { VoraNucleicEntity } from './Nucleic'
import { VoraProteinEntity } from './Protein'
import { VoraWaterEntity } from './Water'
import type { VoraStructureEntry } from '../VoraStructureEntry'
import { Subject, type Subscription } from 'rxjs'
import { OrderedSet } from 'molstar/lib/mol-data/int'
import {
  StructureElement,
  Unit,
  type Structure as MolStructure,
} from 'molstar/lib/mol-model/structure'
import type { UnitIndex } from 'molstar/lib/mol-model/structure/structure/element/util'
import {
  type StateBuilder,
  StateObjectRef,
  StateObjectSelector,
} from 'molstar/lib/mol-state'
import { getChainEntries } from '../chain'
import {
  inChains,
  inMultiChainResidues,
  VoraSSQOperators,
  VoraStructureSelectionQueries,
} from '../query'
import { Mat4 } from 'molstar/lib/mol-math/linear-algebra'
import type { SymmetryOperator } from 'molstar/lib/mol-math/geometry'
import { StateTransforms } from 'molstar/lib/mol-plugin-state/transforms'
import { PluginCommands } from 'molstar/lib/mol-plugin/commands'
import { MmcifFormat } from 'molstar/lib/mol-model-formats/structure/mmcif'
import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import type { StructureSelectionQuery } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'
import { ReprProps } from './VoraResidue'
import type { StructureRepresentationRegistry } from 'molstar/lib/mol-repr/structure/registry'
import { Color } from 'molstar/lib/mol-util/color'

type RepresentationKey =
  | StructureRepresentationRegistry.BuiltIn
  | 'vora-atom-reprs'
  | `vora-label-${'element' | 'residue' | 'chain'}`

type GroupedLabelLevel = 'element' | 'residue'
type GroupedReprGroup = {
  residuesByChain: Map<string, Set<number>>
  signature?: string
  component?: Component
  repr?: Representation
}
import { setSubtreeVisibility } from 'molstar/lib/mol-plugin/behavior/static/state'

type VoraModelResourceState = 'visible' | 'hidden' | 'unloaded'

type GroupedStickLevel =
  | 'very-thin'
  | 'thin'
  | 'medium'
  | 'thick'
  | 'very-thick'
export type VoraModelGroupedResiduesSnapshot = Record<string, string>
export type VoraModelSessionSnapshot = {
  visible: boolean
  treeVisibility: {
    hiddenEntities: string[]
    hiddenChains: string[]
    hiddenResidues: string[]
  }
  deleted: {
    chains: string[]
    residuesByChain: VoraModelGroupedResiduesSnapshot
    atoms: number[]
  }
  labels: {
    residue: VoraModelGroupedResiduesSnapshot[]
    element: VoraModelGroupedResiduesSnapshot[]
  }
  atomReprs: {
    line: VoraModelGroupedResiduesSnapshot[]
    ballAndStick: VoraModelGroupedResiduesSnapshot[]
    spacefill: VoraModelGroupedResiduesSnapshot[]
    stick: {
      level: GroupedStickLevel
      residuesByChain: VoraModelGroupedResiduesSnapshot
    }[]
  }
  atomColors: {
    scope: 'all-visible' | 'partial'
    residuesByChain?: VoraModelGroupedResiduesSnapshot
    colorHex: `#${string}`
    carbonOnly: boolean
  }[]
  polymerCartoonColors: {
    scope: 'all-visible' | 'partial'
    mode: 'manual' | 'secondary'
    residuesByChain?: VoraModelGroupedResiduesSnapshot
    colorHex?: `#${string}`
  }[]
}
export type VoraModelDeleteHistorySnapshot = {
  visible: boolean
  deleted: VoraModelSessionSnapshot['deleted']
}
type GroupedStickGroup = {
  level: GroupedStickLevel
  residuesByChain: Map<string, Set<number>>
  signature?: string
  component?: Component
  repr?: Representation
}
type GroupedAtomReprTarget = 'line' | 'ball-and-stick' | 'stick' | 'spacefill'

export class VoraModel {
  static readonly LARGE_STRUCTURE_PROTEIN_RESIDUE_THRESHOLD = 100000
  static readonly LARGE_STRUCTURE_PROTEIN_CHAIN_THRESHOLD = 500
  static readonly LARGE_STRUCTURE_ATOM_THRESHOLD = 1000000

  static async create(
    vm: VoraMolstar,
    entry: VoraStructureEntry,
    modelIndex: number,
  ) {
    const voraModel = new VoraModel(vm, entry, modelIndex)
    await voraModel.#initializeEntities()
    voraModel.#subscribeEvents()
    return voraModel
  }
  readonly #vm: VoraMolstar
  readonly entry: VoraStructureEntry
  readonly modelIndex: number
  readonly model!: Model
  readonly structure!: Structure
  readonly chains!: string[]
  readonly protein!: VoraProteinEntity
  readonly nucleic!: VoraNucleicEntity
  readonly ligand!: VoraLigandEntity
  readonly lipid!: VoraLipidEntity
  readonly ion!: VoraIonEntity
  readonly water!: VoraWaterEntity
  readonly component!: Component
  readonly #deletedChainIds = new Set<string>()
  readonly #deletedResidueIds = new Map<string, Set<number>>()
  readonly #deletedAtomElementIds = new Set<number>()
  #atomColorAllVisibleState:
    | {
        colorHex: `#${string}`
        carbonOnly: boolean
      }
    | undefined
  readonly #atomColorStates = new Map<
    string,
    {
      colorHex: `#${string}`
      carbonOnly: boolean
    }
  >()
  #polymerCartoonAllVisibleState:
    | {
        mode: 'manual'
        colorHex: `#${string}`
      }
    | {
        mode: 'secondary'
      }
    | undefined
  readonly #polymerCartoonStates = new Map<
    string,
    | {
        mode: 'manual'
        colorHex: `#${string}`
      }
    | {
        mode: 'secondary'
      }
  >()

  #representations: Map<RepresentationKey, Representation> | undefined
  #groupedLabelGroups: Map<GroupedLabelLevel, GroupedReprGroup[]> | undefined
  #groupedLineGroups: GroupedReprGroup[] | undefined
  #groupedBallAndStickGroups: GroupedReprGroup[] | undefined
  #groupedSpacefillGroups: GroupedReprGroup[] | undefined
  #groupedStickGroups:
    | Map<GroupedStickLevel | 'all', GroupedStickGroup[]>
    | undefined

  readonly selection = {
    state: 'none' as 'none' | 'partial' | 'all',
  }

  metadata = {
    stars: 0 as 0 | 1 | 2 | 3,
    memo: '',
    largeStructureAuto: false,
  }

  readonly changed = new Subject()
  private constructor(
    vm: VoraMolstar,
    entry: VoraStructureEntry,
    modelIndex: number,
  ) {
    this.#vm = vm
    this.entry = entry
    this.modelIndex = modelIndex
  }

  get label() {
    return this.model.obj?.label ?? 'ERROR'
  }

  get hasEntityPolySeq() {
    if (this.entry.format !== 'mmcif') return false
    if (this.model.data == null) return false

    // Check if the model was created from an mmCIF file
    if (MmcifFormat.is(this.model.data.sourceData)) {
      // Access the entity_poly_seq category from the mmCIF database
      const { entity_poly_seq } = this.model.data.sourceData.data.db

      // Check if the category exists and has rows
      return !!entity_poly_seq && entity_poly_seq._rowCount > 0
    }

    // If not mmCIF, it doesn't have entity_poly_seq
    return false
  }

  get #allEntities() {
    return [
      this.protein,
      this.nucleic,
      this.ligand,
      this.lipid,
      this.ion,
      this.water,
    ] as const
  }
  get modelVisible() {
    return !this.model.cell?.state.isHidden
  }
  get hasDeletedTargets() {
    return (
      this.#deletedChainIds.size > 0 ||
      this.#deletedResidueIds.size > 0 ||
      this.#deletedAtomElementIds.size > 0
    )
  }

  #buildTreeHiddenResidueSelectionQuery(hiddenResidueKeys: readonly string[]) {
    const residuesByChain = new Map<string, number[]>()
    for (const key of hiddenResidueKeys) {
      const [, chain, authSeqIdRaw] = key.split(':')
      if (chain == null || authSeqIdRaw == null) continue
      const authSeqId = Number(authSeqIdRaw)
      if (!Number.isFinite(authSeqId)) continue
      const ids = residuesByChain.get(chain) ?? []
      ids.push(authSeqId)
      residuesByChain.set(chain, ids)
    }
    if (residuesByChain.size === 0) return undefined
    return inMultiChainResidues(residuesByChain)
  }

  #buildSingleResidueSelectionQuery(
    entityType: string,
    chain: string,
    authSeqId: number,
  ) {
    return this.#buildTreeHiddenResidueSelectionQuery([
      this.#residueVisibilityKey(entityType, chain, authSeqId),
    ])
  }

  #getEffectiveHiddenResidueKeys(
    treeVisibility: VoraModelSessionSnapshot['treeVisibility'],
  ) {
    const hiddenEntities = new Set(treeVisibility.hiddenEntities)
    const hiddenChains = new Set(treeVisibility.hiddenChains)

    return treeVisibility.hiddenResidues.filter((key) => {
      const [entityType, chain, authSeqIdRaw] = key.split(':')
      if (entityType == null || chain == null || authSeqIdRaw == null) return false
      if (hiddenEntities.has(entityType)) return false
      if (hiddenChains.has(this.#chainVisibilityKey(entityType, chain))) return false
      const authSeqId = Number(authSeqIdRaw)
      if (!Number.isFinite(authSeqId)) return false
      return !this.isResidueDeletedByKey(chain, authSeqId)
    })
  }

  async #syncTreeHiddenResidueMask(
    previousTreeVisibility: VoraModelSessionSnapshot['treeVisibility'],
    nextTreeVisibility: VoraModelSessionSnapshot['treeVisibility'],
  ) {
    const previousHiddenResidueSelection =
      this.#buildTreeHiddenResidueSelectionQuery(
        this.#getEffectiveHiddenResidueKeys(previousTreeVisibility),
      )
    const nextHiddenResidueSelection =
      this.#buildTreeHiddenResidueSelectionQuery(
        this.#getEffectiveHiddenResidueKeys(nextTreeVisibility),
      )
    const resetSelection =
      previousHiddenResidueSelection == null
        ? nextHiddenResidueSelection
        : nextHiddenResidueSelection == null
          ? previousHiddenResidueSelection
          : VoraSSQOperators.Union(
              previousHiddenResidueSelection,
              nextHiddenResidueSelection,
            )

    await this.#applyTreeHiddenResidueMaskTheme(
      nextHiddenResidueSelection,
      resetSelection,
    )
  }

  get hasAtomColorTargets() {
    return (
      (this.#groupedLineGroups?.length ?? 0) > 0 ||
      (this.#groupedBallAndStickGroups?.length ?? 0) > 0 ||
      (this.#groupedSpacefillGroups?.length ?? 0) > 0 ||
      Array.from(this.#groupedStickGroups?.values() ?? []).some(
        (groups) => groups.length > 0,
      ) ||
      this.#representations?.has('vora-atom-reprs') === true
    )
  }

  getDeletedStats() {
    const residueCount = Array.from(this.#deletedResidueIds.values()).reduce(
      (sum, ids) => sum + ids.size,
      0,
    )
    return {
      chains: this.#deletedChainIds.size,
      residues: residueCount,
      atoms: this.#deletedAtomElementIds.size,
    }
  }

  isChainDeleted(chain: string) {
    return this.#deletedChainIds.has(chain)
  }

  hasVisibleResiduesInChain(chain: string, residueCount: number) {
    if (this.#deletedChainIds.has(chain)) return false
    if (residueCount <= 0) return false
    return (this.#deletedResidueIds.get(chain)?.size ?? 0) < residueCount
  }

  isResidueDeleted(residue: Residue) {
    if (this.#deletedChainIds.has(residue.chain)) return true
    return this.#deletedResidueIds.get(residue.chain)?.has(residue.authSeqId) ?? false
  }

  isResidueDeletedByKey(chain: string, authSeqId: number) {
    if (this.#deletedChainIds.has(chain)) return true
    return this.#deletedResidueIds.get(chain)?.has(authSeqId) ?? false
  }

  isAtomDeleted(elementId: number, residue?: Residue) {
    if (this.#deletedAtomElementIds.has(elementId)) return true
    if (residue == null) return false
    return this.isResidueDeleted(residue)
  }

  hasVisibleStructure(baseTarget: Component = this.structure) {
    const targetStructure = baseTarget.data
    if (targetStructure == null) return false

    if (!this.hasDeletedTargets) {
      return targetStructure.units.some((unit) => unit.elements.length > 0)
    }

    const loci = this.#buildVisibleExportLoci(targetStructure)
    return !StructureElement.Loci.isEmpty(loci)
  }

  async createVisibleExportStructure(
    baseTarget: Component,
    label: string,
  ): Promise<{
    structure: Component
    dispose: () => Promise<void>
  }> {
    const targetStructure = baseTarget.data
    if (targetStructure == null || !this.hasDeletedTargets) {
      return {
        structure: baseTarget,
        dispose: async () => {},
      }
    }

    const loci = this.#buildVisibleExportLoci(targetStructure)
    if (StructureElement.Loci.isEmpty(loci)) {
      throw new Error('No visible structure remains after delete filter')
    }

    const bundle = StructureElement.Bundle.fromLoci(loci)
    const update = this.#vm.plugin.build()
    const selection = update.to(baseTarget).apply(
      StateTransforms.Model.StructureSelectionFromBundle,
      {
        bundle,
        label,
      },
    )
    await update.commit()

    const selector = selection.selector
    return {
      structure: selector,
      dispose: async () => {
        const cleanup = this.#vm.plugin.build()
        cleanup.delete(selector)
        await cleanup.commit()
      },
    }
  }

  #buildVisibleExportLoci(structure: MolStructure) {
    const hierarchy = this.model.data?.atomicHierarchy
    if (hierarchy == null) {
      return StructureElement.Loci.all(structure)
    }

    const chains = hierarchy.chains
    const residues = hierarchy.residues
    const chainAtomSegments = hierarchy.chainAtomSegments
    const elementsPerUnit = [] as {
      unit: Unit
      indices: OrderedSet<UnitIndex>
    }[]

    for (const unit of structure.units) {
      if (unit.kind !== Unit.Kind.Atomic) {
        const allIndices = [] as number[]
        for (let i = 0; i < unit.elements.length; i += 1) {
          allIndices.push(i)
        }
        if (allIndices.length > 0) {
          elementsPerUnit.push({
            unit,
            indices: OrderedSet.ofSortedArray(
              Int32Array.from(allIndices),
            ) as OrderedSet<UnitIndex>,
          })
        }
        continue
      }

      const atomicUnit = unit as Unit.Atomic
      const visibleIndices = [] as number[]
      for (let i = 0; i < atomicUnit.elements.length; i += 1) {
        const elementIdx = atomicUnit.elements[i]!

        if (this.#deletedAtomElementIds.has(elementIdx)) continue

        const chainIdx = chainAtomSegments.index[elementIdx]
        if (chainIdx == null) continue
        const chain = chains.label_asym_id.value(chainIdx)
        if (this.#deletedChainIds.has(chain)) continue

        const residueIdx = atomicUnit.residueIndex[elementIdx]
        const authSeqId =
          residueIdx == null ? undefined : residues.auth_seq_id.value(residueIdx)
        if (
          authSeqId != null &&
          (this.#deletedResidueIds.get(chain)?.has(authSeqId) ?? false)
        ) {
          continue
        }

        visibleIndices.push(i)
      }

      if (visibleIndices.length > 0) {
        elementsPerUnit.push({
          unit: atomicUnit,
          indices: OrderedSet.ofSortedArray(
            Int32Array.from(visibleIndices),
          ) as OrderedSet<UnitIndex>,
        })
      }
    }

    return StructureElement.Loci(structure, elementsPerUnit)
  }
  get structureVisible(): boolean | 'indeterminate' {
    const visibles = this.#allEntities
      .filter((e) => e.component)
      .map((e) => e.visible)

    let visibleCount = 0
    let invisibleCount = 0
    for (const visible of visibles) {
      if (visible === 'indeterminate') return 'indeterminate'
      if (visible) {
        visibleCount++
      } else {
        invisibleCount++
      }
      if (visibleCount > 0 && invisibleCount > 0) {
        return 'indeterminate'
      }
    }

    return visibleCount > 0
  }

  get transformedStructure() {
    return this.structure.cell == null
      ? undefined
      : this.#vm.plugin.state.data.selectQ((q) =>
          q
            .byRef(this.structure.cell!.transform.ref)
            .subtree()
            .withTransformer(
              StateTransforms.Model.TransformStructureConformation,
            ),
        )[0]
  }

  get transformedStructureRef() {
    return this.transformedStructure == null
      ? undefined
      : new StateObjectSelector(
          this.transformedStructure.transform.ref,
          this.transformedStructure.parent,
        )
  }

  get exportName() {
    return `${this.entry.label}_model${this.modelIndex + 1}`
  }
  get resourceState() {
    return this.#resourceState
  }
  #resourceState: VoraModelResourceState = 'visible'
  #visibilityQueue = Promise.resolve()
  #scheduledReleaseTimer: ReturnType<typeof setTimeout> | null = null
  static readonly HIDE_RELEASE_DELAY_MS = 400

  #applyVisibilityToModelTree(isHidden: boolean) {
    this.#vm.plugin.state.data.updateCellState(this.model!.cell!.transform.ref, {
      isHidden,
    })
    this.#vm.plugin.state.data.updateCellState(this.structure.ref, { isHidden })
    // Force subtree visibility on structure so representation nodes are kept in sync.
    setSubtreeVisibility(this.#vm.plugin.state.data, this.structure.ref, isHidden)

    const transformedRef = this.transformedStructureRef?.ref
    if (transformedRef) {
      this.#vm.plugin.state.data.updateCellState(transformedRef, { isHidden })
      setSubtreeVisibility(this.#vm.plugin.state.data, transformedRef, isHidden)
    }
  }

  async releaseRepresentations() {
    if (this.#resourceState === 'unloaded') return
    await this.#unloadModelRepresentations()
    this.#resourceState = 'unloaded'
  }

  async restoreRepresentations() {
    if (this.#resourceState !== 'unloaded') return
    await this.rebuildDefaultRepr()
    this.#resourceState = this.modelVisible ? 'visible' : 'hidden'
  }

  #cancelScheduledRelease() {
    if (this.#scheduledReleaseTimer != null) {
      clearTimeout(this.#scheduledReleaseTimer)
      this.#scheduledReleaseTimer = null
    }
  }

  #scheduleReleaseRepresentations() {
    this.#cancelScheduledRelease()
    this.#scheduledReleaseTimer = setTimeout(() => {
      this.#scheduledReleaseTimer = null

      if (this.modelVisible) return

      this.#visibilityQueue = this.#visibilityQueue
        .catch(() => {
          // keep queue alive after a failed task
        })
        .then(async () => {
          if (this.modelVisible) return
          await this.releaseRepresentations()
          this.#vm.managers.structure.changed.next({ reason: 'repr' })
        })
    }, VoraModel.HIDE_RELEASE_DELAY_MS)
  }

  async #unloadModelRepresentations() {
    if (this.structure.cell == null) return

    const refs = this.#vm.plugin.state.data
      .selectQ((q) =>
        q
          .byRef(this.structure.cell!.transform.ref)
          .subtree()
          .withTransformer(StateTransforms.Representation.StructureRepresentation3D),
      )
      .map((cell) => cell.transform.ref)

    for (const ref of Array.from(new Set(refs))) {
      await this.#vm.plugin.commands.dispatch(PluginCommands.State.RemoveObject, {
        state: this.#vm.plugin.state.data,
        ref,
        removeParentGhosts: false,
      })
    }
  }
  setModelVisibility(
    visible: boolean,
    options?: {
      emitChanged?: boolean
      preferFastHide?: boolean
    },
  ) {
    const emitChanged = options?.emitChanged ?? true
    const preferFastHide = options?.preferFastHide ?? false
    const prevResourceState = this.#resourceState
    const unloadOnHide = this.#vm.managers.structure.unloadReprOnModelHide.value
    const isHidden = !visible

    if (
      this.modelVisible === visible &&
      !(visible && prevResourceState === 'unloaded')
    ) {
      // IGNORE CALL
      return this.#visibilityQueue
    }

    // Immediate state reflection for responsive include/exclude UX.
    this.#applyVisibilityToModelTree(isHidden)
    this.#vm.plugin.canvas3d?.requestDraw()
    this.#resourceState = visible
      ? 'visible'
      : unloadOnHide && !preferFastHide
        ? 'unloaded'
        : 'hidden'
    if (emitChanged) {
      this.#vm.managers.structure.changed.next({ reason: 'structure' })
    }

    this.#visibilityQueue = this.#visibilityQueue
      .catch(() => {
        // keep queue alive after a failed visibility task
      })
      .then(async () => {
        await this.#setModelVisibilityInternal(
          visible,
          prevResourceState,
          unloadOnHide && !preferFastHide,
        )
      })
    return this.#visibilityQueue
  }

  async #setModelVisibilityInternal(
    visible: boolean,
    prevResourceState: VoraModelResourceState,
    unloadOnHide: boolean,
  ) {
    if (!visible) {
      if (unloadOnHide) {
        this.#scheduleReleaseRepresentations()
      }
    } else {
      this.#cancelScheduledRelease()
      if (prevResourceState === 'unloaded') {
        await this.restoreRepresentations()
        this.#vm.managers.structure.changed.next({ reason: 'repr' })
        this.#vm.plugin.canvas3d?.requestDraw()
      }
    }

    this.#resourceState = visible ? 'visible' : this.#resourceState
  }

  setSubtreeVisibility(visible: boolean) {
    this.#vm.cmd.setSubtreeVisibility(this.structure, visible)
  }

  toggleVisiblity() {
    this.#vm.cmd.toggleVisibility(this.model)
  }

  toggleCollapsed() {
    this.#vm.cmd.toggleCollapsed(this.structure)
  }

  rename(name: string) {
    switch (true) {
      case name == null:
      case name.length === 0:
        return [false, 'Name cannot be empty'] as const

      case name === this.label:
        return [true, 'Same as current name'] as const

      case this.entry.models.some((model) => model.label === name):
        return [false, 'Name already exists'] as const

      default:
        // change model label only, without specific Standard API
        this.model.obj!.label = name
        this.#vm.managers.structure.changed.next({ reason: 'ui' })
        return [true, 'Rename'] as const
    }
  }

  setStars(stars: 0 | 1 | 2 | 3) {
    this.metadata.stars = stars
    this.#vm.managers.structure.changed.next({ reason: 'ui' })
  }

  #allChains() {
    return [
      ...this.protein.chains.values().toArray(),
      ...this.nucleic.chains.values().toArray(),
      ...this.ligand.chains.values().toArray(),
      ...this.lipid.chains.values().toArray(),
      ...this.ion.chains.values().toArray(),
      ...this.water.chains.values().toArray(),
    ]
  }

  #allResidues() {
    return this.#allChains().flatMap((chain) => chain.residues)
  }
  static readonly GROUPED_REPR_SYNC_RESIDUE_LIMIT = 256
  static readonly DELETE_YIELD_CHUNK_SIZE = 512

  async #yieldMainThread() {
    if ('scheduler' in window) {
      // @ts-expect-error scheduler typing is not available in TS lib yet
      await window.scheduler.yield()
      return
    }
    await Promise.resolve()
  }

  #getSelectedElementIndices() {
    const selectionEntry =
      this.#vm.plugin.managers.structure.selection.entries.get(this.structure.ref)
    if (selectionEntry == null) return new Set<number>()

    const selectedElements = new Set<number>()
    for (const { indices, unit } of selectionEntry.selection.elements) {
      const arr = OrderedSet.toArray(indices)
      for (const i of arr) {
        const element = unit.elements[i]
        if (element != null) selectedElements.add(element)
      }
    }
    return selectedElements
  }

  async deleteSelection(
    scope: 'atom' | 'residue' | 'chain',
    options?: {
      emitChanged?: boolean
    },
  ) {
    const emitChanged = options?.emitChanged ?? true
    let selectedElements = new Set<number>()
    let groupedReprTargets = [] as Residue[]
    let themeSelectionQuery: StructureSelectionQuery | undefined

    if (scope === 'chain') {
      const selectedChains = this.#allChains().filter(
        (chain) => chain.selection.state !== 'none',
      )
      if (selectedChains.length === 0) return

      const selectedChainIds = new Set(
        selectedChains.map((chain) => chain.chain),
      )
      if (selectedChainIds.size > 0) {
        themeSelectionQuery = inChains(Array.from(selectedChainIds))
      }
      let index = 0
      for (const chainId of selectedChainIds) {
        this.#deletedChainIds.add(chainId)
        index += 1
        if (index % VoraModel.DELETE_YIELD_CHUNK_SIZE === 0) {
          await this.#yieldMainThread()
        }
      }

      // 대량 체인 삭제 시 grouped repr 정리는 비용이 커서 건너뛴다.
      groupedReprTargets = []
    } else if (scope === 'residue') {
      const selectedResidues = this.#allResidues().filter(
        (residue) => residue.selection.state !== 'none',
      )
      if (selectedResidues.length === 0) return
      groupedReprTargets = selectedResidues.map((r) => r.residue)
      const residuesByChain = new Map(
        Array.from(
          Map.groupBy(
            selectedResidues.map((r) => r.residue),
            (residue) => residue.chain,
          ).entries(),
        ).map(([chain, residues]) => [
          chain,
          residues.map((residue) => residue.authSeqId),
        ]),
      )

      let index = 0
      for (const residue of selectedResidues) {
        const authSeqIds = this.#deletedResidueIds.get(residue.chain.chain)
        if (authSeqIds == null) {
          this.#deletedResidueIds.set(
            residue.chain.chain,
            new Set([residue.residue.authSeqId]),
          )
        } else {
          authSeqIds.add(residue.residue.authSeqId)
        }
        index += 1
        if (index % VoraModel.DELETE_YIELD_CHUNK_SIZE === 0) {
          await this.#yieldMainThread()
        }
      }

      if (groupedReprTargets.length > VoraModel.GROUPED_REPR_SYNC_RESIDUE_LIMIT) {
        groupedReprTargets = []
      }
      if (selectedResidues.length > 0) {
        themeSelectionQuery = inMultiChainResidues(
          residuesByChain,
        )
      }
    } else {
      selectedElements = this.#getSelectedElementIndices()
      if (selectedElements.size === 0) return

      let index = 0
      for (const elementId of selectedElements) {
        this.#deletedAtomElementIds.add(elementId)
        index += 1
        if (index % VoraModel.DELETE_YIELD_CHUNK_SIZE === 0) {
          await this.#yieldMainThread()
        }
      }
    }

    await this.#syncAfterDeletedChanged(groupedReprTargets, {
      emitChanged,
      themeSelectionQuery,
    })
  }

  async restoreSelection(scope?: 'atom' | 'residue' | 'chain') {
    if (scope == null) {
      await this.clearDeleted()
      return
    }

    if (scope === 'chain') {
      const selectedChains = this.#allChains().filter(
        (chain) => chain.selection.state !== 'none',
      )
      if (selectedChains.length === 0) return

      const selectedChainIds = new Set(
        selectedChains.map((chain) => chain.chain),
      )
      for (const chainId of selectedChainIds) this.#deletedChainIds.delete(chainId)
    } else if (scope === 'residue') {
      const selectedResidues = this.#allResidues().filter(
        (residue) => residue.selection.state !== 'none',
      )
      if (selectedResidues.length === 0) return

      for (const residue of selectedResidues) {
        const authSeqIds = this.#deletedResidueIds.get(residue.chain.chain)
        authSeqIds?.delete(residue.residue.authSeqId)
        if (authSeqIds != null && authSeqIds.size === 0) {
          this.#deletedResidueIds.delete(residue.chain.chain)
        }
      }
    } else {
      const selectedElements = this.#getSelectedElementIndices()
      if (selectedElements.size === 0) return

      for (const elementId of selectedElements) {
        this.#deletedAtomElementIds.delete(elementId)
      }
    }

    await this.#syncAfterDeletedChanged()
  }

  async clearDeleted() {
    if (!this.hasDeletedTargets) return
    this.#deletedChainIds.clear()
    this.#deletedResidueIds.clear()
    this.#deletedAtomElementIds.clear()
    await this.#syncAfterDeletedChanged()
  }

  captureSessionSnapshot(): VoraModelSessionSnapshot {
    return {
      visible: this.modelVisible,
      treeVisibility: this.#serializeTreeVisibility(),
      deleted: {
        chains: Array.from(this.#deletedChainIds).sort((a, b) => a.localeCompare(b)),
        residuesByChain: this.#serializeResiduesByChainMap(this.#deletedResidueIds),
        atoms: Array.from(this.#deletedAtomElementIds).sort((a, b) => a - b),
      },
      labels: {
        residue: this.#serializeGroupedReprGroups(
          this.#groupedLabelGroups?.get('residue'),
        ),
        element: this.#serializeGroupedReprGroups(
          this.#groupedLabelGroups?.get('element'),
        ),
      },
      atomReprs: {
        line: this.#serializeGroupedReprGroups(this.#groupedLineGroups),
        ballAndStick: this.#serializeGroupedReprGroups(
          this.#groupedBallAndStickGroups,
        ),
        spacefill: this.#serializeGroupedReprGroups(
          this.#groupedSpacefillGroups,
        ),
        stick: (
          Array.from(this.#groupedStickGroups?.entries() ?? []) as [
            GroupedStickLevel,
            GroupedStickGroup[],
          ][]
        )
          .flatMap(([level, groups]) =>
            groups.map((group) => ({
              level,
              residuesByChain: this.#serializeResiduesByChainMap(
                group.residuesByChain,
              ),
            })),
          )
          .sort((a, b) =>
            JSON.stringify(a).localeCompare(JSON.stringify(b)),
          ),
      },
      atomColors: this.#serializeAtomColorStates(),
      polymerCartoonColors: this.#serializePolymerCartoonColorStates(),
    }
  }

  captureSessionSignature() {
    return [
      this.modelVisible ? '1' : '0',
      this.#treeVisibilitySnapshotKey(this.#serializeTreeVisibility()),
      this.#deletedSnapshotKey({
        chains: Array.from(this.#deletedChainIds).sort((a, b) => a.localeCompare(b)),
        residuesByChain: this.#serializeResiduesByChainMap(this.#deletedResidueIds),
        atoms: Array.from(this.#deletedAtomElementIds).sort((a, b) => a - b),
      }),
      this.#groupedSnapshotListKey(
        this.#serializeGroupedReprGroups(this.#groupedLabelGroups?.get('residue')),
      ),
      this.#groupedSnapshotListKey(
        this.#serializeGroupedReprGroups(this.#groupedLabelGroups?.get('element')),
      ),
      this.#groupedSnapshotListKey(
        this.#serializeGroupedReprGroups(this.#groupedLineGroups),
      ),
      this.#groupedSnapshotListKey(
        this.#serializeGroupedReprGroups(this.#groupedBallAndStickGroups),
      ),
      this.#groupedSnapshotListKey(
        this.#serializeGroupedReprGroups(this.#groupedSpacefillGroups),
      ),
      this.#stickSnapshotKey(
        (
          Array.from(this.#groupedStickGroups?.entries() ?? []) as [
            GroupedStickLevel,
            GroupedStickGroup[],
          ][]
        ).flatMap(([level, groups]) =>
          groups.map((group) => ({
            level,
            residuesByChain: this.#serializeResiduesByChainMap(group.residuesByChain),
          })),
        ),
      ),
      this.#atomColorSnapshotKey(this.#serializeAtomColorStates()),
      this.#polymerCartoonColorSnapshotKey(
        this.#serializePolymerCartoonColorStates(),
      ),
    ].join('||')
  }

  captureAtomColorHistorySnapshot() {
    return this.#serializeAtomColorStates()
  }

  captureDeleteHistorySnapshot(): VoraModelDeleteHistorySnapshot {
    return {
      visible: this.modelVisible,
      deleted: {
        chains: Array.from(this.#deletedChainIds).sort((a, b) => a.localeCompare(b)),
        residuesByChain: this.#serializeResiduesByChainMap(this.#deletedResidueIds),
        atoms: Array.from(this.#deletedAtomElementIds).sort((a, b) => a - b),
      },
    }
  }

  captureDeleteHistorySignature() {
    const snapshot = this.captureDeleteHistorySnapshot()
    return [
      snapshot.visible ? '1' : '0',
      this.#deletedSnapshotKey(snapshot.deleted),
    ].join('||')
  }

  captureAtomColorHistorySignature() {
    return this.#atomColorSnapshotKey(this.#serializeAtomColorStates())
  }

  capturePolymerCartoonColorHistorySnapshot() {
    return this.#serializePolymerCartoonColorStates()
  }

  capturePolymerCartoonColorHistorySignature() {
    return this.#polymerCartoonColorSnapshotKey(
      this.#serializePolymerCartoonColorStates(),
    )
  }

  async applyAtomColorHistorySnapshot(
    atomColors: VoraModelSessionSnapshot['atomColors'],
    options?: {
      emitChanged?: boolean
    },
  ) {
    await this.#applyAtomColorSnapshot(atomColors)
    if (options?.emitChanged ?? true) {
      this.#vm.managers.structure.changed.next({ reason: 'structure' })
    }
    this.#vm.plugin.canvas3d?.requestDraw()
  }

  async applyDeleteHistorySnapshot(
    snapshot: VoraModelDeleteHistorySnapshot,
    options?: {
      emitChanged?: boolean
    },
  ) {
    const emitChanged = options?.emitChanged ?? true
    const canvas3d = this.#vm.plugin.canvas3d
    const currentDeletedSnapshot = this.captureDeleteHistorySnapshot()
    const deletedChanged =
      this.#deletedSnapshotKey(currentDeletedSnapshot.deleted) !==
      this.#deletedSnapshotKey(snapshot.deleted)
    const visibleChanged = currentDeletedSnapshot.visible !== snapshot.visible
    if (deletedChanged) {
      canvas3d?.pause(true)
    }

    try {
      this.#deletedChainIds.clear()
      this.#deletedResidueIds.clear()
      this.#deletedAtomElementIds.clear()

      for (const chain of snapshot.deleted.chains) {
        this.#deletedChainIds.add(chain)
      }
      for (const [chain, encodedAuthSeqIds] of Object.entries(
        snapshot.deleted.residuesByChain,
      )) {
        this.#deletedResidueIds.set(
          chain,
          new Set(this.#decodeResidueIdRanges(encodedAuthSeqIds)),
        )
      }
      for (const atomId of snapshot.deleted.atoms) {
        this.#deletedAtomElementIds.add(atomId)
      }

      if (visibleChanged) {
        await this.setModelVisibility(snapshot.visible, {
          emitChanged: false,
          preferFastHide: true,
        })
      }

      if (deletedChanged && this.modelVisible) {
        await this.#applyDeletedMaskThemeChunked(
          snapshot.deleted,
          currentDeletedSnapshot.deleted,
        )
        if (
          this.#shouldRerenderGroupedAfterDeleteSnapshotChange(
            currentDeletedSnapshot.deleted,
            snapshot.deleted,
          )
        ) {
          await this.#rerenderGroupedAtomReprs()
          await this.#rerenderGroupedLabels()
        }

        const currentTreeVisibility = this.#serializeTreeVisibility()
        const hiddenResidueSelection =
          this.#buildTreeHiddenResidueSelectionQuery(
            this.#getEffectiveHiddenResidueKeys(currentTreeVisibility),
          )
        if (hiddenResidueSelection != null) {
          await this.#applyTreeHiddenResidueMaskTheme(hiddenResidueSelection)
        }
      }
    } finally {
      if (deletedChanged) {
        canvas3d?.resume()
      }
    }

    if (emitChanged) {
      this.#vm.managers.structure.changed.next({ reason: 'structure' })
    }
    canvas3d?.requestDraw()
  }

  async applyPolymerCartoonColorHistorySnapshot(
    polymerCartoonColors: VoraModelSessionSnapshot['polymerCartoonColors'],
    options?: {
      emitChanged?: boolean
    },
  ) {
    await this.#applyPolymerCartoonColorSnapshot(polymerCartoonColors)
    if (options?.emitChanged ?? true) {
      this.#vm.managers.structure.changed.next({ reason: 'structure' })
    }
    this.#vm.plugin.canvas3d?.requestDraw()
  }

  async applySessionSnapshot(
    snapshot: VoraModelSessionSnapshot,
    options?: {
      emitChanged?: boolean
    },
  ) {
    const emitChanged = options?.emitChanged ?? true
    const currentSnapshot = this.captureSessionSnapshot()
    const colorOnlySnapshotChange = this.#isColorOnlySnapshotChange(
      currentSnapshot,
      snapshot,
    )
    const treeVisibilityChanged =
      this.#treeVisibilitySnapshotKey(currentSnapshot.treeVisibility) !==
      this.#treeVisibilitySnapshotKey(snapshot.treeVisibility)
    const deletedChanged = this.#deletedSnapshotKey(currentSnapshot.deleted) !== this.#deletedSnapshotKey(snapshot.deleted)
    const atomReprsChanged =
      this.#atomReprsSnapshotKey(currentSnapshot.atomReprs) !==
      this.#atomReprsSnapshotKey(snapshot.atomReprs)
    const labelsChanged =
      this.#labelsSnapshotKey(currentSnapshot.labels) !==
      this.#labelsSnapshotKey(snapshot.labels)
    const atomColorsChanged =
      this.#atomColorSnapshotKey(currentSnapshot.atomColors) !==
      this.#atomColorSnapshotKey(snapshot.atomColors)
    const polymerCartoonColorsChanged =
      this.#polymerCartoonColorSnapshotKey(currentSnapshot.polymerCartoonColors) !==
      this.#polymerCartoonColorSnapshotKey(snapshot.polymerCartoonColors)
    const visibleChanged = currentSnapshot.visible !== snapshot.visible

    if (colorOnlySnapshotChange) {
      await this.#applyAtomColorSnapshot(snapshot.atomColors)
      await this.#applyPolymerCartoonColorSnapshot(snapshot.polymerCartoonColors)
      if (emitChanged) {
        this.#vm.managers.structure.changed.next({ reason: 'structure' })
      }
      this.#vm.plugin.canvas3d?.requestDraw()
      return
    }

    const allResidues = this.#allResidues().map((residue) => residue.residue)

    if (atomReprsChanged) {
      await this.removeResiduesFromGroupedAtomRepr(allResidues)
      for (const grouped of snapshot.atomReprs.line) {
        await this.#addResiduesToGroupedAtomLine(this.#getResiduesFromSnapshot(grouped))
      }
      for (const grouped of snapshot.atomReprs.ballAndStick) {
        await this.#addResiduesToGroupedBallAndStick(
          this.#getResiduesFromSnapshot(grouped),
        )
      }
      for (const grouped of snapshot.atomReprs.spacefill) {
        await this.#addResiduesToGroupedSpacefill(this.#getResiduesFromSnapshot(grouped))
      }
      for (const grouped of snapshot.atomReprs.stick) {
        await this.#addResiduesToGroupedStick(
          grouped.level,
          this.#getResiduesFromSnapshot(grouped.residuesByChain),
        )
      }
    }

    if (labelsChanged) {
      await this.removeResiduesFromGroupedLabel(allResidues)
      for (const grouped of snapshot.labels.residue) {
        await this.addResiduesToGroupedLabel(
          'residue',
          this.#getResiduesFromSnapshot(grouped),
        )
      }
      for (const grouped of snapshot.labels.element) {
        await this.addResiduesToGroupedLabel(
          'element',
          this.#getResiduesFromSnapshot(grouped),
        )
      }
    }

    if (deletedChanged) {
      const previousDeletedSelection = this.#buildDeletedSelectionQuery(
        this.#deletedChainIds,
        this.#deletedResidueIds,
      )

      this.#deletedChainIds.clear()
      this.#deletedResidueIds.clear()
      this.#deletedAtomElementIds.clear()

      for (const chain of snapshot.deleted.chains) {
        this.#deletedChainIds.add(chain)
      }
      for (const [chain, encodedAuthSeqIds] of Object.entries(
        snapshot.deleted.residuesByChain,
      )) {
        this.#deletedResidueIds.set(
          chain,
          new Set(this.#decodeResidueIdRanges(encodedAuthSeqIds)),
        )
      }
      for (const atomId of snapshot.deleted.atoms) {
        this.#deletedAtomElementIds.add(atomId)
      }

      const nextDeletedSelection = this.#buildDeletedSelectionQuery(
        this.#deletedChainIds,
        this.#deletedResidueIds,
      )
      const resetDeletedSelection =
        previousDeletedSelection == null
          ? nextDeletedSelection
          : nextDeletedSelection == null
            ? previousDeletedSelection
            : VoraSSQOperators.Union(previousDeletedSelection, nextDeletedSelection)

      if (this.modelVisible) {
        await this.#applyDeletedMaskTheme(
          nextDeletedSelection,
          resetDeletedSelection,
        )
      }

      if (!atomReprsChanged) {
        await this.#rerenderGroupedAtomReprs()
      }
      if (!labelsChanged) {
        await this.#rerenderGroupedLabels()
      }

      if (!treeVisibilityChanged) {
        const currentTreeVisibility = this.#serializeTreeVisibility()
        const hiddenResidueSelection =
          this.#buildTreeHiddenResidueSelectionQuery(
            this.#getEffectiveHiddenResidueKeys(currentTreeVisibility),
          )
        if (hiddenResidueSelection != null) {
          await this.#applyTreeHiddenResidueMaskTheme(hiddenResidueSelection)
        }
      }
    }

    if (atomColorsChanged) {
      await this.#applyAtomColorSnapshot(snapshot.atomColors)
    }
    if (polymerCartoonColorsChanged) {
      await this.#applyPolymerCartoonColorSnapshot(snapshot.polymerCartoonColors)
    }

    if (visibleChanged) {
      await this.setModelVisibility(snapshot.visible, {
        emitChanged: false,
        preferFastHide: true,
      })
    }
    if (treeVisibilityChanged) {
      await this.#applyTreeVisibilitySnapshot(snapshot.treeVisibility)
    }

    if (emitChanged) {
      this.#vm.managers.structure.changed.next({ reason: 'structure' })
    }
    this.#vm.plugin.canvas3d?.requestDraw()
  }

  #isColorOnlySnapshotChange(
    current: VoraModelSessionSnapshot,
    snapshot: VoraModelSessionSnapshot,
  ) {
    const atomColorsEqual =
      this.#atomColorSnapshotKey(current.atomColors) ===
      this.#atomColorSnapshotKey(snapshot.atomColors)
    const polymerColorsEqual =
      this.#polymerCartoonColorSnapshotKey(current.polymerCartoonColors) ===
      this.#polymerCartoonColorSnapshotKey(snapshot.polymerCartoonColors)
    if (atomColorsEqual && polymerColorsEqual) {
      return false
    }

    return (
      current.visible === snapshot.visible &&
      this.#treeVisibilitySnapshotKey(current.treeVisibility) ===
        this.#treeVisibilitySnapshotKey(snapshot.treeVisibility) &&
      this.#deletedSnapshotKey(current.deleted) ===
        this.#deletedSnapshotKey(snapshot.deleted) &&
      this.#labelsSnapshotKey(current.labels) ===
        this.#labelsSnapshotKey(snapshot.labels) &&
      this.#atomReprsSnapshotKey(current.atomReprs) ===
        this.#atomReprsSnapshotKey(snapshot.atomReprs)
    )
  }

  async applyAllVisiblePolymerCartoonColor(colorHex: `#${string}`) {
    await this.#applyAllVisiblePolymerCartoonTheme({
      mode: 'manual',
      colorHex,
    })
    this.rememberAllVisiblePolymerCartoonColor(colorHex)
  }

  rememberPolymerCartoonColor(
    residues: readonly Residue[],
    colorHex: `#${string}`,
  ) {
    for (const residue of residues) {
      this.#polymerCartoonStates.set(this.#atomColorResidueKey(residue), {
        mode: 'manual',
        colorHex,
      })
    }
  }

  rememberAllVisiblePolymerCartoonColor(colorHex: `#${string}`) {
    this.#polymerCartoonAllVisibleState = {
      mode: 'manual',
      colorHex,
    }
    this.#polymerCartoonStates.clear()
  }

  async applyAllVisiblePolymerCartoonSecondary() {
    await this.#applyAllVisiblePolymerCartoonSecondaryRepr()
    this.rememberAllVisiblePolymerCartoonSecondary()
  }

  rememberPolymerCartoonSecondary(residues: readonly Residue[]) {
    for (const residue of residues) {
      this.#polymerCartoonStates.set(this.#atomColorResidueKey(residue), {
        mode: 'secondary',
      })
    }
  }

  rememberAllVisiblePolymerCartoonSecondary() {
    this.#polymerCartoonAllVisibleState = {
      mode: 'secondary',
    }
    this.#polymerCartoonStates.clear()
  }

  async resetAllVisiblePolymerCartoonColor() {
    await this.#applyAllVisiblePolymerCartoonTheme({
      mode: 'reset',
    })
    this.#polymerCartoonAllVisibleState = undefined
    this.#polymerCartoonStates.clear()
  }

  async #syncAfterDeletedChanged(
    residuesForGroupedRepr?: readonly Residue[],
    options?: {
      emitChanged?: boolean
      themeSelectionQuery?: StructureSelectionQuery
    },
  ) {
    const emitChanged = options?.emitChanged ?? true
    if (residuesForGroupedRepr != null && residuesForGroupedRepr.length > 0) {
      await this.removeResiduesFromGroupedAtomRepr(residuesForGroupedRepr)
      await this.removeResiduesFromGroupedLabel(residuesForGroupedRepr)
      // grouped repr 재렌더링 시 새 component가 생성되면 overpaint가 초기화되므로
      // 저장된 atomColor 상태를 다시 적용한다.
      await this.#reapplyAtomColorState()
    }

    // 기존 표현(예: ball-and-stick)을 유지하기 위해 전체 repr 재생성은 피하고,
    // 삭제 selection에 투명도 테마만 덮어써서 canvas를 동기화한다.
    if (this.modelVisible) {
      await this.#applyDeletedMaskTheme(options?.themeSelectionQuery)
    }
    if (emitChanged) {
      this.#vm.managers.structure.changed.next({ reason: 'soft-delete' })
    }
  }

  #buildDeletedSelectionQuery(
    deletedChainIds: ReadonlySet<string>,
    deletedResidueIds: ReadonlyMap<string, Set<number>>,
  ) {
    const residueEntries = Array.from(deletedResidueIds.entries())
      .map(([chain, authSeqIds]) => [chain, Array.from(authSeqIds)] as const)
      .filter(([, authSeqIds]) => authSeqIds.length > 0)
    const selectionQueries = [] as ReturnType<typeof inChains>[]

    if (deletedChainIds.size > 0) {
      selectionQueries.push(inChains(Array.from(deletedChainIds)))
    }
    if (residueEntries.length > 0) {
      selectionQueries.push(inMultiChainResidues(new Map(residueEntries)))
    }

    if (selectionQueries.length === 0) return undefined
    return selectionQueries.reduce((prev, cur) =>
      VoraSSQOperators.Union(prev, cur),
    )
  }

  async #applyDeletedMaskTheme(
    themeSelectionQuery?: StructureSelectionQuery,
    resetSelectionQuery?: StructureSelectionQuery,
  ) {
    const targets = this.#vm.plugin.managers.structure.hierarchy.current.structures.filter(
      (structure) => structure.cell.transform.ref === this.structure.ref,
    )
    if (targets.length === 0) return

    if (resetSelectionQuery != null) {
      await this.#vm.plugin.managers.structure.component.applyTheme(
        {
          action: { name: 'transparency', params: { value: 0 } },
          representations: ['cartoon', 'line', 'ball-and-stick', 'spacefill'],
          selection: resetSelectionQuery,
        },
        targets,
      )
    }

    const deletedSelection =
      themeSelectionQuery ??
      this.#buildDeletedSelectionQuery(
        this.#deletedChainIds,
        this.#deletedResidueIds,
      )
    if (deletedSelection == null) return

    await this.#vm.plugin.managers.structure.component.applyTheme(
      {
        action: { name: 'transparency', params: { value: 1 } },
        representations: ['cartoon', 'line', 'ball-and-stick', 'spacefill'],
        selection: deletedSelection,
      },
      targets,
    )
  }

  #buildDeletedSelectionQueriesFromSnapshot(
    snapshot:
      | VoraModelSessionSnapshot['deleted']
      | VoraModelDeleteHistorySnapshot['deleted'],
  ) {
    const queries = [] as StructureSelectionQuery[]

    const chainIds = [...snapshot.chains]
    for (let i = 0; i < chainIds.length; i += 32) {
      const chunk = chainIds.slice(i, i + 32)
      if (chunk.length > 0) {
        queries.push(inChains(chunk))
      }
    }

    const residuesByChain = new Map<string, number[]>()
    let residueCount = 0
    const flushResidueChunk = () => {
      if (residuesByChain.size === 0) return
      queries.push(inMultiChainResidues(new Map(residuesByChain)))
      residuesByChain.clear()
      residueCount = 0
    }

    for (const [chain, encodedAuthSeqIds] of Object.entries(snapshot.residuesByChain)) {
      const authSeqIds = this.#decodeResidueIdRanges(encodedAuthSeqIds)
      for (let i = 0; i < authSeqIds.length; i += 200) {
        const chunk = authSeqIds.slice(i, i + 200)
        residuesByChain.set(chain, chunk)
        residueCount += chunk.length
        if (residueCount >= 200) {
          flushResidueChunk()
        }
      }
    }
    flushResidueChunk()

    return queries
  }

  async #applyDeletedMaskThemeChunked(
    nextDeleted:
      | VoraModelSessionSnapshot['deleted']
      | VoraModelDeleteHistorySnapshot['deleted'],
    previousDeleted?:
      | VoraModelSessionSnapshot['deleted']
      | VoraModelDeleteHistorySnapshot['deleted'],
  ) {
    const targets = this.#vm.plugin.managers.structure.hierarchy.current.structures.filter(
      (structure) => structure.cell.transform.ref === this.structure.ref,
    )
    if (targets.length === 0) return

    if (previousDeleted != null) {
      const resetQueries = this.#buildDeletedSelectionQueriesFromSnapshot(previousDeleted)
      for (const query of resetQueries) {
        await this.#vm.plugin.managers.structure.component.applyTheme(
          {
            action: { name: 'transparency', params: { value: 0 } },
            representations: ['cartoon', 'line', 'ball-and-stick', 'spacefill'],
            selection: query,
          },
          targets,
        )
        await this.#yieldMainThread()
      }
    }

    const nextQueries = this.#buildDeletedSelectionQueriesFromSnapshot(nextDeleted)
    for (const query of nextQueries) {
      await this.#vm.plugin.managers.structure.component.applyTheme(
        {
          action: { name: 'transparency', params: { value: 1 } },
          representations: ['cartoon', 'line', 'ball-and-stick', 'spacefill'],
          selection: query,
        },
        targets,
      )
      await this.#yieldMainThread()
    }
  }

  async reapplyDeletedMaskTheme() {
    if (!this.modelVisible) return
    if (!this.hasDeletedTargets) return
    await this.#applyDeletedMaskTheme()
  }

  async #applyTreeHiddenResidueMaskTheme(
    themeSelectionQuery?: StructureSelectionQuery,
    resetSelectionQuery?: StructureSelectionQuery,
  ) {
    const targets = this.#vm.plugin.managers.structure.hierarchy.current.structures.filter(
      (structure) => structure.cell.transform.ref === this.structure.ref,
    )
    if (targets.length === 0) return

    if (resetSelectionQuery != null) {
      await this.#vm.plugin.managers.structure.component.applyTheme(
        {
          action: { name: 'transparency', params: { value: 0 } },
          representations: ['cartoon', 'line', 'ball-and-stick', 'spacefill'],
          selection: resetSelectionQuery,
        },
        targets,
      )
      await this.reapplyDeletedMaskTheme()
    }

    if (themeSelectionQuery == null) return

    await this.#vm.plugin.managers.structure.component.applyTheme(
      {
        action: { name: 'transparency', params: { value: 1 } },
        representations: ['cartoon', 'line', 'ball-and-stick', 'spacefill'],
        selection: themeSelectionQuery,
      },
      targets,
    )
  }

  async #syncTreeSingleResidueMaskTheme(
    entityType: string,
    chain: string,
    authSeqId: number,
    visible: boolean,
  ) {
    const query = this.#buildSingleResidueSelectionQuery(entityType, chain, authSeqId)
    if (query == null) return

    if (visible) {
      await this.#applyTreeHiddenResidueMaskTheme(undefined, query)
      return
    }

    await this.#applyTreeHiddenResidueMaskTheme(query, query)
  }

  async setTreeResidueVisibility(residue: Residue, visible: boolean) {
    const previousTreeVisibility = this.#serializeTreeVisibility()
    const residueView = this.#allChains()
      .flatMap((chain) => chain.residues)
      .find(
        (candidate) =>
          candidate.residue.chain === residue.chain &&
          candidate.residue.authSeqId === residue.authSeqId,
      )
    const chain = residueView?.chain
    const entity = chain?.entity
    if (residueView == null || chain == null || entity == null) return

    const entityKey = entity.type
    const chainKey = this.#chainVisibilityKey(entity.type, chain.chain)
    const residueKey = this.#residueVisibilityKey(
      entity.type,
      residue.chain,
      residue.authSeqId,
    )

    const nextTreeVisibility = {
      hiddenEntities: previousTreeVisibility.hiddenEntities.filter(
        (key) => key !== entityKey,
      ),
      hiddenChains: previousTreeVisibility.hiddenChains.filter(
        (key) => key !== chainKey,
      ),
      hiddenResidues: previousTreeVisibility.hiddenResidues.filter(
        (key) => key !== residueKey,
      ),
    }

    if (visible) {
      if (previousTreeVisibility.hiddenEntities.includes(entityKey)) {
        for (const siblingChain of entity.chains.values()) {
          if (siblingChain.chain === chain.chain) continue
          nextTreeVisibility.hiddenChains.push(
            this.#chainVisibilityKey(entity.type, siblingChain.chain),
          )
        }
      }

      if (
        previousTreeVisibility.hiddenEntities.includes(entityKey) ||
        previousTreeVisibility.hiddenChains.includes(chainKey)
      ) {
        for (const siblingResidue of chain.residues) {
          if (this.isResidueDeleted(siblingResidue.residue)) continue
          if (
            siblingResidue.residue.chain === residue.chain &&
            siblingResidue.residue.authSeqId === residue.authSeqId
          ) {
            continue
          }
          nextTreeVisibility.hiddenResidues.push(
            this.#residueVisibilityKey(
              entity.type,
              siblingResidue.residue.chain,
              siblingResidue.residue.authSeqId,
            ),
          )
        }
      }
    } else {
      nextTreeVisibility.hiddenResidues.push(residueKey)
    }

    nextTreeVisibility.hiddenChains = Array.from(
      new Set(nextTreeVisibility.hiddenChains),
    ).sort((a, b) => a.localeCompare(b))
    nextTreeVisibility.hiddenResidues = Array.from(
      new Set(nextTreeVisibility.hiddenResidues),
    ).sort((a, b) => a.localeCompare(b))

    const parentVisibilityUnchanged =
      previousTreeVisibility.hiddenEntities.includes(entityKey) ===
        nextTreeVisibility.hiddenEntities.includes(entityKey) &&
      previousTreeVisibility.hiddenChains.includes(chainKey) ===
        nextTreeVisibility.hiddenChains.includes(chainKey)

    if (parentVisibilityUnchanged) {
      const residueComponent = residueView.component
      if (residueComponent != null) {
        residueView.setSubtreeVisibility(visible)
      }
      await this.#syncTreeSingleResidueMaskTheme(
        entityKey,
        residue.chain,
        residue.authSeqId,
        visible,
      )
    } else {
      await this.#applyTreeVisibilitySnapshotForEntities(
        previousTreeVisibility,
        nextTreeVisibility,
        [entity],
      )
    }
    this.#vm.managers.structure.changed.next({ reason: 'structure' })
    this.#vm.plugin.canvas3d?.requestDraw()
  }

  async setTreeModelVisibility(visible: boolean) {
    const nextTreeVisibility = visible
      ? {
          hiddenEntities: [] as string[],
          hiddenChains: [] as string[],
          hiddenResidues: [] as string[],
        }
      : {
          hiddenEntities: this.#allEntities
            .filter((entity) => entity.component != null)
            .map((entity) => entity.type)
            .sort((a, b) => a.localeCompare(b)),
          hiddenChains: [] as string[],
          hiddenResidues: [] as string[],
        }

    await this.#applyTreeVisibilitySnapshot(nextTreeVisibility)
    this.#vm.managers.structure.changed.next({ reason: 'structure' })
    this.#vm.plugin.canvas3d?.requestDraw()
  }

  async setTreeChainVisibility(chainId: string, visible: boolean) {
    const previousTreeVisibility = this.#serializeTreeVisibility()
    const chain = this.#allChains().find((candidate) => candidate.chain === chainId)
    if (chain?.component == null) return

    chain.setSubtreeVisibility(visible)

    const nextTreeVisibility = this.#serializeTreeVisibility()
    await this.#syncTreeHiddenResidueMask(previousTreeVisibility, nextTreeVisibility)
    this.#vm.managers.structure.changed.next({ reason: 'structure' })
    this.#vm.plugin.canvas3d?.requestDraw()
  }

  async setTreeEntityVisibility(entityType: string, visible: boolean) {
    const previousTreeVisibility = this.#serializeTreeVisibility()
    const entity = this.#allEntities.find((candidate) => candidate.type === entityType)
    if (entity == null) return

    for (const chain of entity.chains.values()) {
      if (chain.component == null) continue
      chain.setSubtreeVisibility(visible)
    }

    const nextTreeVisibility = this.#serializeTreeVisibility()
    await this.#syncTreeHiddenResidueMask(previousTreeVisibility, nextTreeVisibility)
    this.#vm.managers.structure.changed.next({ reason: 'structure' })
    this.#vm.plugin.canvas3d?.requestDraw()
  }

  /**
   * modified from
   * src/mol-plugin-ui/structure/superposition.tsx transform async function
   */
  async transform(matrix: Mat4, coordinateSystem?: SymmetryOperator) {
    const p = this.#vm.plugin
    const s = this.structure
    const o = this.transformedStructure

    const transform =
      coordinateSystem && !Mat4.isIdentity(coordinateSystem.matrix)
        ? Mat4.mul(Mat4(), coordinateSystem.matrix, matrix)
        : matrix

    const params = {
      transform: {
        name: 'matrix' as const,
        params: { data: transform, transpose: false },
      },
    }

    const b = o
      ? p.state.data.build().to(o).update(params)
      : p.state.data
          .build()
          .to(s)
          .insert(
            StateTransforms.Model.TransformStructureConformation,
            params,
            { tags: 'SuperpositionTransform' },
          )

    await p.runTask(p.state.data.updateTree(b))
  }

  getMolblockIfSDF() {
    if (this.entry.format !== 'sdf') return undefined
    if (typeof this.entry.data.data !== 'string') return undefined

    const sourceData = this.entry.data.data
    return sourceData
      .trim()
      .split('$$$$\n')
      .map((m) => m.trim())
      .filter((m) => m.length > 0)
      .at(this.modelIndex)
  }

  async #initializeEntities() {
    const builder = this.#vm.plugin.builders.structure

    const model = await builder.createModel(this.entry.trajectory, {
      modelIndex: this.modelIndex,
    })

    // CAUTION: is it OK? YES, it is OK
    model.obj!.label = model.data!.entryId

    // @ts-expect-error Awaited initialized
    this.model = model

    const modelProperties = await builder.insertModelProperties(
      model,
      undefined, // currently no params
    )

    const structure = await builder.createStructure(
      modelProperties || model,
      { name: 'model', params: {} },
      { isCollapsed: false },
      // IMPORTANT: use 'model' to all assembly shown
      // mol-plugin-state/transforms/model.ts#L616
    )
    // @ts-expect-error Awaited initialized
    this.structure = structure

    // const quality: RenderingQuality = 'highest'

    const structureCell = StateObjectRef.resolveAndCheck(
      this.#vm.plugin.state.data,
      structure,
    )
    if (structureCell == null) throw new Error('Structure not found')

    const chains = getChainEntries(model)
    // @ts-expect-error Awaited initialized
    this.chains = chains

    const atomCount = this.model.data?.atomicHierarchy.atoms._rowCount ?? 0
    const earlyLargeStructureAuto =
      chains.length >= VoraModel.LARGE_STRUCTURE_PROTEIN_CHAIN_THRESHOLD ||
      atomCount >= VoraModel.LARGE_STRUCTURE_ATOM_THRESHOLD
    this.metadata.largeStructureAuto = earlyLargeStructureAuto

    if (
      earlyLargeStructureAuto &&
      !this.#vm.managers.structure.chainOnlyMode.value
    ) {
      this.#vm.managers.structure.chainOnlyMode.next(true)
      this.#vm.managers.interaction.setGranularity('chain')
    }

    await this.#vm.plugin.dataTransaction(async () => {
      const proteinP = VoraProteinEntity.create(this.#vm, this)
      const nucleicP = VoraNucleicEntity.create(this.#vm, this)
      const ligandP = VoraLigandEntity.create(this.#vm, this)
      const lipidP = VoraLipidEntity.create(this.#vm, this)
      const ionP = VoraIonEntity.create(this.#vm, this)
      const waterP = VoraWaterEntity.create(this.#vm, this)

      const [protein, nucleic, ligand, lipid, ion, water] = await Promise.all([
        proteinP,
        nucleicP,
        ligandP,
        lipidP,
        ionP,
        waterP,
      ])

      // @ts-expect-error Awaited initialized
      this.protein = protein
      // @ts-expect-error Awaited initialized
      this.nucleic = nucleic
      // @ts-expect-error Awaited initialized
      this.ligand = ligand
      // @ts-expect-error Awaited initialized
      this.lipid = lipid
      // @ts-expect-error Awaited initialized
      this.ion = ion
      // @ts-expect-error Awaited initialized
      this.water = water
    })

    const proteinChainCount = this.protein.chains.size
    const proteinResidueCount = this.protein.chains
      .values()
      .toArray()
      .reduce(
        (sum, chain) => sum + (chain.residueCount ?? chain.residues.length),
        0,
      )
    const atomCountAfterEntity =
      this.model.data?.atomicHierarchy.atoms._rowCount ?? 0
    this.metadata.largeStructureAuto =
      proteinResidueCount >=
        VoraModel.LARGE_STRUCTURE_PROTEIN_RESIDUE_THRESHOLD ||
      proteinChainCount >= VoraModel.LARGE_STRUCTURE_PROTEIN_CHAIN_THRESHOLD ||
      atomCountAfterEntity >= VoraModel.LARGE_STRUCTURE_ATOM_THRESHOLD
  }

  #subscriptions = new Set<Subscription>()
  #subscribeEvents() {
    const events = this.#vm.plugin.state.events

    // const created$ = events.cell.created.subscribe((e) => {
    //   if (e.cell.transform.parent === this.structure.cell!.transform.parent) {
    //     // Handle cell creation related to this structure entry
    //     console.debug('Cell created:', e.cell)
    //   }
    // })
    // created event must be handled in the structure manager

    const updated$ = events.cell.stateUpdated.subscribe((e) => {
      switch (e.ref) {
        // case this.data.ref:
        //   this.#vm.managers.structure.changed.next(null)
        //   this.changed.next(null)
        //   break
        // case this.trajectory.ref:
        case this.model.ref:
        case this.structure.ref:
          this.changed.next(null)
          break

        default:
          break
      }
    })

    // check this.model removed
    const removed$ = events.cell.removed.subscribe((e) => {
      if (e.ref === this.model.ref) {
        // TODO what i have to do?
        // const index = this.#vm.managers.structure.entries.indexOf(this)
        // if (index !== -1) {
        //   this.#vm.managers.structure.entries.splice(index, 1)
        //   this.#vm.managers.structure.changed.next(null)
        // }

        this[Symbol.dispose]()
      }
    })

    // this.#subscriptions.add(created$)
    this.#subscriptions.add(updated$)
    this.#subscriptions.add(removed$)
  }

  offRepr(reprType: RepresentationKey) {
    const repr = this.#representations?.get(reprType)
    if (repr) {
      // doesn't delete, just hide
      this.#vm.plugin.state.data.updateCellState(repr.ref, {
        isHidden: true,
      })
    }

    if (
      reprType === 'vora-label-element' ||
      reprType === 'vora-label-residue'
    ) {
      const level: GroupedLabelLevel =
        reprType === 'vora-label-element' ? 'element' : 'residue'
      const groups = this.#groupedLabelGroups?.get(level) ?? []
      for (const group of groups) {
        if (group.repr) {
          this.#vm.plugin.state.data.updateCellState(group.repr.ref, {
            isHidden: true,
          })
        }
      }
    }

    if (reprType === 'vora-atom-reprs') {
      const groups = this.#groupedLineGroups ?? []
      for (const group of groups) {
        if (group.repr) {
          this.#vm.plugin.state.data.updateCellState(group.repr.ref, {
            isHidden: true,
          })
        }
      }
      const ballAndStickGroups = this.#groupedBallAndStickGroups ?? []
      for (const group of ballAndStickGroups) {
        if (group.repr) {
          this.#vm.plugin.state.data.updateCellState(group.repr.ref, {
            isHidden: true,
          })
        }
      }
      const spacefillGroups = this.#groupedSpacefillGroups ?? []
      for (const group of spacefillGroups) {
        if (group.repr) {
          this.#vm.plugin.state.data.updateCellState(group.repr.ref, {
            isHidden: true,
          })
        }
      }
      const stickGroups = Array.from(
        this.#groupedStickGroups?.values() ?? [],
      ).flat()
      for (const group of stickGroups) {
        if (group.repr) {
          this.#vm.plugin.state.data.updateCellState(group.repr.ref, {
            isHidden: true,
          })
        }
      }
    }
  }

  buildRepr(
    builder: StateBuilder.Root,
    props: StructureRepresentationBuiltInProps,
    retainIsHidden = false,
  ) {
    if (this.structure == null) return
    return this.#buildReprOn(
      builder,
      this.structure,
      props,
      retainIsHidden,
      true,
    )
  }

  #buildReprOn(
    builder: StateBuilder.Root,
    structure: Structure,
    props: StructureRepresentationBuiltInProps,
    retainIsHidden: boolean,
    trackOnResidue: boolean,
    tagOverride?: string,
  ) {
    const key: RepresentationKey = (() => {
      switch (props.type) {
        // AtomReprKeys
        case 'line':
        case 'ball-and-stick':
        case 'spacefill':
          // case 'stick': stick is implemented with ball-and-stick
          return 'vora-atom-reprs'

        case 'label':
          type TypeParams =
            StructureRepresentationRegistry.BuiltInParams<'label'>

          const level = (props.typeParams as TypeParams)?.level ?? 'residue'
          return `vora-label-${level}`
        default:
          return props.type! as StructureRepresentationRegistry.BuiltIn
      }
    })()

    const repr =
      this.#vm.plugin.builders.structure.representation.buildRepresentation(
        builder,
        structure,
        props,
        // tag is optional, BUT
        // if tag exists, molstar use applyOrUpdateTagged method to update exists repr
        // useful for vora specific repr group control
        // and retaining theme (color or transparency) when change repr
        { tag: tagOverride ?? key, initialState: { isHidden: false } },
      )

    if (!retainIsHidden)
      this.#vm.plugin.state.data.updateCellState(repr.ref, { isHidden: false })

    if (trackOnResidue) {
      if (this.#representations == null) {
        this.#representations = new Map()
      }
      this.#representations.set(key, repr)
    }

    return repr
  }

  buildLabelRepr(builder: StateBuilder.Root, level: 'element' | 'residue') {
    let reprProps: StructureRepresentationBuiltInProps
    switch (level) {
      case 'element':
        reprProps = ReprProps.LabelElement
        break
      case 'residue':
        reprProps = ReprProps.LabelResidue
        break
    }

    return this.buildRepr(builder, reprProps)
  }

  async addResiduesToGroupedLabel(
    level: GroupedLabelLevel,
    residues: readonly Residue[],
  ) {
    if (residues.length === 0) return
    if (this.#groupedLabelGroups == null) this.#groupedLabelGroups = new Map()

    const groups = this.#groupedLabelGroups.get(level) ?? []
    const target = groups.find((group) =>
      residues.some(
        (residue) =>
          group.residuesByChain.get(residue.chain)?.has(residue.authSeqId) ??
          false,
      ),
    )

    if (target == null) {
      const newGroup: GroupedReprGroup = {
        residuesByChain: this.#toResiduesByChainMap(residues),
      }
      groups.push(newGroup)
      this.#groupedLabelGroups.set(level, groups)
      await this.#renderGroupedLabelGroup(level, newGroup)
      return
    }

    for (const residue of residues) {
      const chainSet = target.residuesByChain.get(residue.chain)
      if (chainSet == null) {
        target.residuesByChain.set(residue.chain, new Set([residue.authSeqId]))
      } else {
        chainSet.add(residue.authSeqId)
      }
    }
    await this.#renderGroupedLabelGroup(level, target)
  }

  async removeResiduesFromGroupedLabel(residues: readonly Residue[]) {
    if (residues.length === 0) return
    await this.#removeResiduesFromGroupedLabelLevel('residue', residues)
    await this.#removeResiduesFromGroupedLabelLevel('element', residues)
  }

  async addResiduesToGroupedAtomRepr(
    reprType: 'line' | 'stick' | 'ball-and-stick' | 'spacefill',
    residues: readonly Residue[],
    options?: {
      level?: GroupedStickLevel
    },
  ) {
    switch (reprType) {
      case 'line':
        await this.removeResiduesFromGroupedAtomRepr(residues, [
          'ball-and-stick',
          'stick',
          'spacefill',
        ])
        return await this.#addResiduesToGroupedAtomLine(residues)
      case 'stick': {
        const level = options?.level
        if (level == null) return
        await this.removeResiduesFromGroupedAtomRepr(residues, [
          'line',
          'ball-and-stick',
          'spacefill',
        ])
        await this.#removeResiduesFromGroupedStickOtherLevels(level, residues)
        return await this.#addResiduesToGroupedStick(level, residues)
      }
      case 'ball-and-stick': {
        await this.removeResiduesFromGroupedAtomRepr(residues, [
          'line',
          'stick',
          'spacefill',
        ])
        return await this.#addResiduesToGroupedBallAndStick(residues)
      }
      case 'spacefill': {
        await this.removeResiduesFromGroupedAtomRepr(residues, [
          'line',
          'stick',
          'ball-and-stick',
        ])
        return await this.#addResiduesToGroupedSpacefill(residues)
      }
    }
  }

  async setHydrogenVisibilityOnAtomRepr(
    residues: readonly Residue[],
    options: {
      ignoreHydrogens: boolean
      ignoreHydrogensVariant: 'all' | 'non-polar'
    },
  ) {
    if (residues.length === 0) return

    const targetResiduesByChain = this.#toResiduesByChainMap(residues)
    const shouldApplyToGroup = (group: GroupedReprGroup | GroupedStickGroup) => {
      for (const [chain, authSeqIds] of group.residuesByChain.entries()) {
        const targetIds = targetResiduesByChain.get(chain)
        if (targetIds == null) continue
        for (const authSeqId of authSeqIds) {
          if (targetIds.has(authSeqId)) return true
        }
      }
      return false
    }

    const applyToRepr = (update: StateBuilder.Root, repr?: Representation) => {
      if (repr?.cell == null) return
      update.to(repr.cell).update(
        StateTransforms.Representation.StructureRepresentation3D,
        (old) => {
          const typeParams = old.type.params as Record<string, unknown>
          typeParams.ignoreHydrogens = options.ignoreHydrogens
          typeParams.ignoreHydrogensVariant = options.ignoreHydrogensVariant
        },
      )
    }

    await this.#vm.managers.camera.updateOnPaused((update) => {
      for (const group of this.#groupedLineGroups ?? []) {
        if (!shouldApplyToGroup(group)) continue
        applyToRepr(update, group.repr)
      }
      for (const group of this.#groupedBallAndStickGroups ?? []) {
        if (!shouldApplyToGroup(group)) continue
        applyToRepr(update, group.repr)
      }
      for (const group of this.#groupedSpacefillGroups ?? []) {
        if (!shouldApplyToGroup(group)) continue
        applyToRepr(update, group.repr)
      }
      for (const group of Array.from(this.#groupedStickGroups?.values() ?? []).flat()) {
        if (!shouldApplyToGroup(group)) continue
        applyToRepr(update, group.repr)
      }

      // 구형 경로(모델 단위 atom repr)와의 호환
      applyToRepr(update, this.#representations?.get('vora-atom-reprs'))
    })
    this.#vm.plugin.canvas3d?.requestDraw()
  }

  async applyAtomColor(
    residues: readonly Residue[],
    colorHex: `#${string}`,
    options?: {
      carbonOnly?: boolean
    },
  ) {
    if (residues.length === 0) return

    const residuesByChain = this.#serializeResiduesByChainMap(
      this.#toResiduesByChainMap(residues),
    )
    const carbonOnly = options?.carbonOnly ?? true

    await this.#applyAtomColorTheme(residuesByChain, {
      mode: 'color',
      colorHex,
      carbonOnly,
    })

    this.rememberAtomColor(residues, colorHex, { carbonOnly })
  }

  async applyAllVisibleAtomColor(
    colorHex: `#${string}`,
    options?: {
      carbonOnly?: boolean
    },
  ) {
    const carbonOnly = options?.carbonOnly ?? true
    await this.#applyAllVisibleAtomColorTheme({
      mode: 'color',
      colorHex,
      carbonOnly,
    })
    this.rememberAllVisibleAtomColor(colorHex, { carbonOnly })
  }

  async resetAtomColor(residues: readonly Residue[]) {
    if (residues.length === 0) return

    const residuesByChain = this.#serializeResiduesByChainMap(
      this.#toResiduesByChainMap(residues),
    )
    await this.#applyAtomColorTheme(residuesByChain, {
      mode: 'reset',
    })
    this.rememberAtomColorReset(residues)
  }

  rememberAtomColor(
    residues: readonly Residue[],
    colorHex: `#${string}`,
    options?: {
      carbonOnly?: boolean
    },
  ) {
    const carbonOnly = options?.carbonOnly ?? true
    for (const residue of residues) {
      this.#atomColorStates.set(this.#atomColorResidueKey(residue), {
        colorHex,
        carbonOnly,
      })
    }
  }

  rememberAtomColorReset(residues: readonly Residue[]) {
    for (const residue of residues) {
      this.#atomColorStates.delete(this.#atomColorResidueKey(residue))
    }
  }

  rememberAllVisibleAtomColor(
    colorHex: `#${string}`,
    options?: {
      carbonOnly?: boolean
    },
  ) {
    this.#atomColorAllVisibleState = {
      colorHex,
      carbonOnly: options?.carbonOnly ?? true,
    }
    this.#atomColorStates.clear()
  }

  clearAllVisibleAtomColor() {
    this.#atomColorAllVisibleState = undefined
    this.#atomColorStates.clear()
  }

  async resetAllVisibleAtomColor() {
    await this.#applyAllVisibleAtomColorTheme({
      mode: 'reset',
    })
    this.clearAllVisibleAtomColor()
  }

  async #addResiduesToGroupedAtomLine(residues: readonly Residue[]) {
    if (residues.length === 0) return

    const groups = this.#groupedLineGroups ?? []
    this.#groupedLineGroups = groups

    const target = groups.find((group) =>
      residues.some(
        (residue) =>
          group.residuesByChain.get(residue.chain)?.has(residue.authSeqId) ??
          false,
      ),
    )

    if (target == null) {
      const newGroup: GroupedReprGroup = {
        residuesByChain: this.#toResiduesByChainMap(residues),
      }
      groups.push(newGroup)
      await this.#renderGroupedAtomLineGroup(newGroup)
      return
    }

    for (const residue of residues) {
      const chainSet = target.residuesByChain.get(residue.chain)
      if (chainSet == null) {
        target.residuesByChain.set(residue.chain, new Set([residue.authSeqId]))
      } else {
        chainSet.add(residue.authSeqId)
      }
    }
    await this.#renderGroupedAtomLineGroup(target)
  }

  async removeResiduesFromGroupedAtomRepr(
    residues: readonly Residue[],
    targets: readonly GroupedAtomReprTarget[] = [
      'line',
      'ball-and-stick',
      'stick',
      'spacefill',
    ],
  ) {
    if (residues.length === 0) return

    if (targets.includes('line')) {
      await this.#removeResiduesFromGroupedLineGroups(residues)
    }
    if (targets.includes('ball-and-stick')) {
      await this.#removeResiduesFromGroupedBallAndStickGroups(residues)
    }
    if (targets.includes('stick')) {
      await this.removeResiduesFromGroupedStickGroup('all', residues)
    }
    if (targets.includes('spacefill')) {
      await this.#removeResiduesFromGroupedSpacefillGroups(residues)
    }
  }

  async #addResiduesToGroupedStick(
    level: GroupedStickLevel,
    residues: readonly Residue[],
  ) {
    if (residues.length === 0) return
    if (this.#groupedStickGroups == null) this.#groupedStickGroups = new Map()

    const groups = this.#groupedStickGroups.get(level) ?? []
    const target = groups.find((group) =>
      residues.some(
        (residue) =>
          group.residuesByChain.get(residue.chain)?.has(residue.authSeqId) ??
          false,
      ),
    )

    if (target == null) {
      const newGroup: GroupedStickGroup = {
        level,
        residuesByChain: this.#toResiduesByChainMap(residues),
      }
      groups.push(newGroup)
      this.#groupedStickGroups.set(level, groups)
      await this.#renderGroupedStickGroup(level, newGroup)
      return
    }

    for (const residue of residues) {
      const chainSet = target.residuesByChain.get(residue.chain)
      if (chainSet == null) {
        target.residuesByChain.set(residue.chain, new Set([residue.authSeqId]))
      } else {
        chainSet.add(residue.authSeqId)
      }
    }
    await this.#renderGroupedStickGroup(level, target)
  }

  async #addResiduesToGroupedBallAndStick(residues: readonly Residue[]) {
    if (residues.length === 0) return

    const groups = this.#groupedBallAndStickGroups ?? []
    this.#groupedBallAndStickGroups = groups

    const target = groups.find((group) =>
      residues.some(
        (residue) =>
          group.residuesByChain.get(residue.chain)?.has(residue.authSeqId) ??
          false,
      ),
    )

    if (target == null) {
      const newGroup: GroupedReprGroup = {
        residuesByChain: this.#toResiduesByChainMap(residues),
      }
      groups.push(newGroup)
      await this.#renderGroupedAtomBallAndStickGroup(newGroup)
      return
    }

    for (const residue of residues) {
      const chainSet = target.residuesByChain.get(residue.chain)
      if (chainSet == null) {
        target.residuesByChain.set(residue.chain, new Set([residue.authSeqId]))
      } else {
        chainSet.add(residue.authSeqId)
      }
    }
    await this.#renderGroupedAtomBallAndStickGroup(target)
  }

  async #addResiduesToGroupedSpacefill(residues: readonly Residue[]) {
    if (residues.length === 0) return

    const groups = this.#groupedSpacefillGroups ?? []
    this.#groupedSpacefillGroups = groups

    const target = groups.find((group) =>
      residues.some(
        (residue) =>
          group.residuesByChain.get(residue.chain)?.has(residue.authSeqId) ??
          false,
      ),
    )

    if (target == null) {
      const newGroup: GroupedReprGroup = {
        residuesByChain: this.#toResiduesByChainMap(residues),
      }
      groups.push(newGroup)
      await this.#renderGroupedAtomSpacefillGroup(newGroup)
      return
    }

    for (const residue of residues) {
      const chainSet = target.residuesByChain.get(residue.chain)
      if (chainSet == null) {
        target.residuesByChain.set(residue.chain, new Set([residue.authSeqId]))
      } else {
        chainSet.add(residue.authSeqId)
      }
    }
    await this.#renderGroupedAtomSpacefillGroup(target)
  }

  async removeResiduesFromGroupedStickGroup(
    level: GroupedStickLevel | 'all',
    residues: readonly Residue[],
  ) {
    const groups =
      level === 'all'
        ? Array.from(this.#groupedStickGroups?.values() ?? []).flat()
        : (this.#groupedStickGroups?.get(level) ?? [])
    if (residues.length === 0 || groups.length === 0) return

    for (let i = groups.length - 1; i >= 0; i--) {
      const group = groups[i]!
      let touched = false

      for (const residue of residues) {
        const chainSet = group.residuesByChain.get(residue.chain)
        if (chainSet == null) continue
        if (chainSet.delete(residue.authSeqId)) touched = true
        if (chainSet.size === 0) group.residuesByChain.delete(residue.chain)
      }

      if (!touched) continue // if this group is not affected, skip
      if (group.residuesByChain.size === 0) {
        await this.#removeGroupedStickGroup(level, i)
      } else {
        await this.#renderGroupedStickGroup(level, group)
      }
    }
  }

  async #removeResiduesFromGroupedLineGroups(residues: readonly Residue[]) {
    const groups = this.#groupedLineGroups ?? []
    if (groups.length === 0) return

    for (let i = groups.length - 1; i >= 0; i--) {
      const group = groups[i]!
      let touched = false

      for (const residue of residues) {
        const chainSet = group.residuesByChain.get(residue.chain)
        if (chainSet == null) continue
        if (chainSet.delete(residue.authSeqId)) touched = true
        if (chainSet.size === 0) group.residuesByChain.delete(residue.chain)
      }

      if (!touched) continue
      if (group.residuesByChain.size === 0) {
        await this.#removeGroupedLineGroup(i)
      } else {
        await this.#renderGroupedAtomLineGroup(group)
      }
    }
  }

  async #removeResiduesFromGroupedBallAndStickGroups(
    residues: readonly Residue[],
  ) {
    const groups = this.#groupedBallAndStickGroups ?? []
    if (groups.length === 0) return

    for (let i = groups.length - 1; i >= 0; i--) {
      const group = groups[i]!
      let touched = false

      for (const residue of residues) {
        const chainSet = group.residuesByChain.get(residue.chain)
        if (chainSet == null) continue
        if (chainSet.delete(residue.authSeqId)) touched = true
        if (chainSet.size === 0) group.residuesByChain.delete(residue.chain)
      }

      if (!touched) continue
      if (group.residuesByChain.size === 0) {
        await this.#removeGroupedBallAndStickGroup(i)
      } else {
        await this.#renderGroupedAtomBallAndStickGroup(group)
      }
    }
  }

  async #removeResiduesFromGroupedSpacefillGroups(
    residues: readonly Residue[],
  ) {
    const groups = this.#groupedSpacefillGroups ?? []
    if (groups.length === 0) return

    for (let i = groups.length - 1; i >= 0; i--) {
      const group = groups[i]!
      let touched = false

      for (const residue of residues) {
        const chainSet = group.residuesByChain.get(residue.chain)
        if (chainSet == null) continue
        if (chainSet.delete(residue.authSeqId)) touched = true
        if (chainSet.size === 0) group.residuesByChain.delete(residue.chain)
      }

      if (!touched) continue
      if (group.residuesByChain.size === 0) {
        await this.#removeGroupedSpacefillGroup(i)
      } else {
        await this.#renderGroupedAtomSpacefillGroup(group)
      }
    }
  }

  async #removeResiduesFromGroupedStickOtherLevels(
    targetLevel: GroupedStickLevel,
    residues: readonly Residue[],
  ) {
    if (residues.length === 0) return

    const levels = Array.from(
      this.#groupedStickGroups?.keys() ?? [],
    ) as GroupedStickLevel[]

    for (const level of levels) {
      if (level === targetLevel) continue
      await this.removeResiduesFromGroupedStickGroup(level, residues)
    }
  }

  async #removeResiduesFromGroupedLabelLevel(
    level: GroupedLabelLevel,
    residues: readonly Residue[],
  ) {
    const groups = this.#groupedLabelGroups?.get(level) ?? []
    if (groups.length === 0) return

    for (let i = groups.length - 1; i >= 0; i--) {
      const group = groups[i]!
      let touched = false
      for (const residue of residues) {
        const chainSet = group.residuesByChain.get(residue.chain)
        if (chainSet == null) continue
        if (chainSet.delete(residue.authSeqId)) touched = true
        if (chainSet.size === 0) group.residuesByChain.delete(residue.chain)
      }

      if (!touched) continue
      if (group.residuesByChain.size === 0) {
        await this.#removeGroupedLabelGroup(level, i)
      } else {
        await this.#renderGroupedLabelGroup(level, group)
      }
    }
  }

  async #renderGroupedLabelGroup(
    level: GroupedLabelLevel,
    group: GroupedReprGroup,
  ) {
    if (group.residuesByChain.size === 0) return

    const grouped = this.#filterDeletedFromGroupedResidues(
      new Map<string, number[]>(
      Array.from(group.residuesByChain.entries()).map(([chain, authSeqIds]) => [
        chain,
        Array.from(authSeqIds),
      ]),
      ),
    )
    if (grouped.size === 0) return

    const signature = Array.from(grouped.entries())
      .map(
        ([chain, authSeqIds]) =>
          [
            chain,
            Array.from(new Set(authSeqIds)).sort((a, b) => a - b),
          ] as const,
      )
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([chain, authSeqIds]) => `${chain}:${authSeqIds.join(',')}`)
      .join('|')

    if (group.component == null || group.signature !== signature) {
      const query = inMultiChainResidues(grouped)
      const component =
        await this.#vm.plugin.builders.structure.tryCreateComponentFromSelection(
          this.structure,
          query,
          `${this.exportName}_label_${level}_${signature}`,
          undefined,
        )

      if (component == null) return

      const previous = group.component
      group.component = component
      group.signature = signature

      if (previous != null && previous.ref !== component.ref) {
        const cleanup = this.#vm.plugin.build()
        cleanup.delete(previous)
        await cleanup.commit()
        group.repr = undefined
      }
    }

    if (group.component == null) return

    let reprProps: StructureRepresentationBuiltInProps
    switch (level) {
      case 'element':
        reprProps = ReprProps.LabelElement
        break
      case 'residue':
        reprProps = ReprProps.LabelResidue
        break
    }

    await this.#vm.managers.camera.updateOnPaused((update) => {
      const repr = this.#buildReprOn(
        update,
        group.component!,
        reprProps,
        false,
        false,
        `vora-label-${level}-${signature}`,
      )
      if (repr) group.repr = repr
    })
  }

  async #renderGroupedAtomLineGroup(group: GroupedReprGroup) {
    if (group.residuesByChain.size === 0) return

    const grouped = this.#filterDeletedFromGroupedResidues(
      new Map<string, number[]>(
      Array.from(group.residuesByChain.entries()).map(([chain, authSeqIds]) => [
        chain,
        Array.from(authSeqIds),
      ]),
      ),
    )
    if (grouped.size === 0) return

    const signature = Array.from(grouped.entries())
      .map(
        ([chain, authSeqIds]) =>
          [
            chain,
            Array.from(new Set(authSeqIds)).sort((a, b) => a - b),
          ] as const,
      )
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([chain, authSeqIds]) => `${chain}:${authSeqIds.join(',')}`)
      .join('|')

    if (group.component == null || group.signature !== signature) {
      const query = inMultiChainResidues(grouped)
      const component =
        await this.#vm.plugin.builders.structure.tryCreateComponentFromSelection(
          this.structure,
          query,
          `${this.exportName}_line_${signature}`,
          undefined,
        )

      if (component == null) return

      const previous = group.component
      group.component = component
      group.signature = signature

      if (previous != null && previous.ref !== component.ref) {
        const cleanup = this.#vm.plugin.build()
        cleanup.delete(previous)
        await cleanup.commit()
        group.repr = undefined
      }
    }

    if (group.component == null) return

    await this.#vm.managers.camera.updateOnPaused((update) => {
      const repr = this.#buildReprOn(
        update,
        group.component!,
        ReprProps.Line,
        false,
        false,
        `vora-atom-reprs-${signature}`,
      )
      if (repr) group.repr = repr
    })
  }

  async #renderGroupedAtomBallAndStickGroup(group: GroupedReprGroup) {
    if (group.residuesByChain.size === 0) return

    const grouped = this.#filterDeletedFromGroupedResidues(
      new Map<string, number[]>(
      Array.from(group.residuesByChain.entries()).map(([chain, authSeqIds]) => [
        chain,
        Array.from(authSeqIds),
      ]),
      ),
    )
    if (grouped.size === 0) return

    const signature = Array.from(grouped.entries())
      .map(
        ([chain, authSeqIds]) =>
          [
            chain,
            Array.from(new Set(authSeqIds)).sort((a, b) => a - b),
          ] as const,
      )
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([chain, authSeqIds]) => `${chain}:${authSeqIds.join(',')}`)
      .join('|')

    if (group.component == null || group.signature !== signature) {
      const query = inMultiChainResidues(grouped)
      const component =
        await this.#vm.plugin.builders.structure.tryCreateComponentFromSelection(
          this.structure,
          query,
          `${this.exportName}_ball_and_stick_${signature}`,
          undefined,
        )

      if (component == null) return

      const previous = group.component
      group.component = component
      group.signature = signature

      if (previous != null && previous.ref !== component.ref) {
        const cleanup = this.#vm.plugin.build()
        cleanup.delete(previous)
        await cleanup.commit()
        group.repr = undefined
      }
    }

    if (group.component == null) return

    await this.#vm.managers.camera.updateOnPaused((update) => {
      const repr = this.#buildReprOn(
        update,
        group.component!,
        ReprProps.BallAndStick,
        false,
        false,
        `vora-ball-and-stick-${signature}`,
      )
      if (repr) group.repr = repr
    })
  }

  async #renderGroupedAtomSpacefillGroup(group: GroupedReprGroup) {
    if (group.residuesByChain.size === 0) return

    const grouped = this.#filterDeletedFromGroupedResidues(
      new Map<string, number[]>(
      Array.from(group.residuesByChain.entries()).map(([chain, authSeqIds]) => [
        chain,
        Array.from(authSeqIds),
      ]),
      ),
    )
    if (grouped.size === 0) return

    const signature = Array.from(grouped.entries())
      .map(
        ([chain, authSeqIds]) =>
          [
            chain,
            Array.from(new Set(authSeqIds)).sort((a, b) => a - b),
          ] as const,
      )
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([chain, authSeqIds]) => `${chain}:${authSeqIds.join(',')}`)
      .join('|')

    if (group.component == null || group.signature !== signature) {
      const query = inMultiChainResidues(grouped)
      const component =
        await this.#vm.plugin.builders.structure.tryCreateComponentFromSelection(
          this.structure,
          query,
          `${this.exportName}_spacefill_${signature}`,
          undefined,
        )

      if (component == null) return

      const previous = group.component
      group.component = component
      group.signature = signature

      if (previous != null && previous.ref !== component.ref) {
        const cleanup = this.#vm.plugin.build()
        cleanup.delete(previous)
        await cleanup.commit()
        group.repr = undefined
      }
    }

    if (group.component == null) return

    await this.#vm.managers.camera.updateOnPaused((update) => {
      const repr = this.#buildReprOn(
        update,
        group.component!,
        ReprProps.CPK,
        false,
        false,
        `vora-spacefill-${signature}`,
      )
      if (repr) group.repr = repr
    })
  }

  async #renderGroupedStickGroup(
    level: GroupedStickLevel | 'all',
    group: GroupedStickGroup,
  ) {
    if (group.residuesByChain.size === 0) return

    const grouped = this.#filterDeletedFromGroupedResidues(
      new Map<string, number[]>(
      Array.from(group.residuesByChain.entries()).map(([chain, authSeqIds]) => [
        chain,
        Array.from(authSeqIds),
      ]),
      ),
    )
    if (grouped.size === 0) return

    const signature = Array.from(grouped.entries())
      .map(
        ([chain, authSeqIds]) =>
          [
            chain,
            Array.from(new Set(authSeqIds)).sort((a, b) => a - b),
          ] as const,
      )
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([chain, authSeqIds]) => `${chain}:${authSeqIds.join(',')}`)
      .join('|')

    if (group.component == null || group.signature !== signature) {
      const query = inMultiChainResidues(grouped)
      const component =
        await this.#vm.plugin.builders.structure.tryCreateComponentFromSelection(
          this.structure,
          query,
          `${this.exportName}_stick_${group.level}_${signature}`,
          undefined,
        )

      if (component == null) return

      const previous = group.component
      group.component = component
      group.signature = signature

      if (previous != null && previous.ref !== component.ref) {
        const cleanup = this.#vm.plugin.build()
        cleanup.delete(previous)
        await cleanup.commit()
        group.repr = undefined
      }
    }

    if (group.component == null) return

    const effectiveLevel = level === 'all' ? group.level : level

    let reprProps: StructureRepresentationBuiltInProps
    switch (effectiveLevel) {
      case 'very-thin':
        reprProps = ReprProps.StickVeryThin
        break
      case 'thin':
        reprProps = ReprProps.StickThin
        break
      case 'medium':
        reprProps = ReprProps.StickMedium
        break
      case 'thick':
        reprProps = ReprProps.StickThick
        break
      case 'very-thick':
        reprProps = ReprProps.StickVeryThick
        break
    }

    await this.#vm.managers.camera.updateOnPaused((update) => {
      const repr = this.#buildReprOn(
        update,
        group.component!,
        reprProps,
        false,
        false,
        `vora-stick-${effectiveLevel}-${signature}`,
      )
      if (repr) group.repr = repr
    })
  }

  async #removeGroupedLabelGroup(level: GroupedLabelLevel, index: number) {
    const groups = this.#groupedLabelGroups?.get(level)
    if (groups == null) return
    const group = groups[index]
    if (group == null) return

    if (group.repr) {
      this.#vm.plugin.state.data.updateCellState(group.repr.ref, {
        isHidden: true,
      })
    }
    if (group.component) {
      const cleanup = this.#vm.plugin.build()
      cleanup.delete(group.component)
      await cleanup.commit()
    }

    groups.splice(index, 1)
    if (groups.length === 0) this.#groupedLabelGroups?.delete(level)
  }

  async #removeGroupedLineGroup(index: number) {
    const groups = this.#groupedLineGroups
    if (groups == null) return
    const group = groups[index]
    if (group == null) return

    if (group.repr) {
      this.#vm.plugin.state.data.updateCellState(group.repr.ref, {
        isHidden: true,
      })
    }
    if (group.component) {
      const cleanup = this.#vm.plugin.build()
      cleanup.delete(group.component)
      await cleanup.commit()
    }

    groups.splice(index, 1)
    if (groups.length === 0) this.#groupedLineGroups = undefined
  }

  async #removeGroupedBallAndStickGroup(index: number) {
    const groups = this.#groupedBallAndStickGroups
    if (groups == null) return
    const group = groups[index]
    if (group == null) return

    if (group.repr) {
      this.#vm.plugin.state.data.updateCellState(group.repr.ref, {
        isHidden: true,
      })
    }
    if (group.component) {
      const cleanup = this.#vm.plugin.build()
      cleanup.delete(group.component)
      await cleanup.commit()
    }

    groups.splice(index, 1)
    if (groups.length === 0) this.#groupedBallAndStickGroups = undefined
  }

  async #removeGroupedSpacefillGroup(index: number) {
    const groups = this.#groupedSpacefillGroups
    if (groups == null) return
    const group = groups[index]
    if (group == null) return

    if (group.repr) {
      this.#vm.plugin.state.data.updateCellState(group.repr.ref, {
        isHidden: true,
      })
    }
    if (group.component) {
      const cleanup = this.#vm.plugin.build()
      cleanup.delete(group.component)
      await cleanup.commit()
    }

    groups.splice(index, 1)
    if (groups.length === 0) this.#groupedSpacefillGroups = undefined
  }

  async #removeGroupedStickGroup(
    level: GroupedStickLevel | 'all',
    index: number,
  ) {
    const groups =
      level === 'all'
        ? Array.from(this.#groupedStickGroups?.values() ?? []).flat()
        : (this.#groupedStickGroups?.get(level) ?? [])
    if (groups == null) return
    const group = groups[index]
    if (group == null) return

    if (group.repr) {
      this.#vm.plugin.state.data.updateCellState(group.repr.ref, {
        isHidden: true,
      })
    }
    if (group.component) {
      const cleanup = this.#vm.plugin.build()
      cleanup.delete(group.component)
      await cleanup.commit()
    }

    groups.splice(index, 1)
    if (groups.length === 0) this.#groupedStickGroups?.delete(level)
  }

  #toResiduesByChainMap(residues: readonly Residue[]) {
    const grouped = new Map<string, Set<number>>()
    for (const residue of residues) {
      if (this.isResidueDeleted(residue)) continue
      const chainSet = grouped.get(residue.chain)
      if (chainSet == null) {
        grouped.set(residue.chain, new Set([residue.authSeqId]))
      } else {
        chainSet.add(residue.authSeqId)
      }
    }
    return grouped
  }

  #serializeResiduesByChainMap(
    grouped: ReadonlyMap<string, Set<number>>,
  ): VoraModelGroupedResiduesSnapshot {
    return Object.fromEntries(
      Array.from(grouped.entries())
        .map(([chain, authSeqIds]) => [
          chain,
          this.#encodeResidueIdRanges(Array.from(authSeqIds).sort((a, b) => a - b)),
        ] as const)
        .sort(([a], [b]) => a.localeCompare(b)),
    )
  }

  #serializeGroupedReprGroups(groups?: readonly GroupedReprGroup[]) {
    return (groups ?? [])
      .map((group) => this.#serializeResiduesByChainMap(group.residuesByChain))
      .sort((a, b) =>
        this.#groupedResiduesSnapshotKey(a).localeCompare(
          this.#groupedResiduesSnapshotKey(b),
        ),
      )
  }

  #serializeAtomColorStates(): VoraModelSessionSnapshot['atomColors'] {
    const serialized = [] as VoraModelSessionSnapshot['atomColors']

    if (this.#atomColorAllVisibleState != null) {
      serialized.push({
        scope: 'all-visible',
        colorHex: this.#atomColorAllVisibleState.colorHex,
        carbonOnly: this.#atomColorAllVisibleState.carbonOnly,
      })
    }

    const grouped = new Map<
      string,
      {
        colorHex: `#${string}`
        carbonOnly: boolean
        residuesByChain: Map<string, Set<number>>
      }
    >()

    for (const [residueKey, state] of this.#atomColorStates.entries()) {
      const [chain, authSeqIdRaw] = residueKey.split(':')
      const authSeqId = Number(authSeqIdRaw)
      if (chain == null || Number.isNaN(authSeqId)) continue
      if (
        this.#atomColorAllVisibleState?.colorHex === state.colorHex &&
        this.#atomColorAllVisibleState?.carbonOnly === state.carbonOnly
      ) {
        continue
      }

      const styleKey = `${state.colorHex}|${state.carbonOnly ? 'carbon' : 'all'}`
      const target = grouped.get(styleKey) ?? {
        colorHex: state.colorHex,
        carbonOnly: state.carbonOnly,
        residuesByChain: new Map<string, Set<number>>(),
      }
      if (!grouped.has(styleKey)) grouped.set(styleKey, target)

      const chainSet = target.residuesByChain.get(chain)
      if (chainSet == null) {
        target.residuesByChain.set(chain, new Set([authSeqId]))
      } else {
        chainSet.add(authSeqId)
      }
    }

    return serialized
      .concat(
        Array.from(grouped.values()).map((state) => ({
          scope: 'partial' as const,
          residuesByChain: this.#serializeResiduesByChainMap(state.residuesByChain),
          colorHex: state.colorHex,
          carbonOnly: state.carbonOnly,
        })),
      )
      .sort((a, b) =>
        this.#atomColorGroupKey(a).localeCompare(this.#atomColorGroupKey(b)),
      )
  }

  #entityVisibilityKey(entity: typeof this.protein | typeof this.nucleic | typeof this.ligand | typeof this.lipid | typeof this.ion | typeof this.water) {
    return entity.type
  }

  #chainVisibilityKey(
    entityType: string,
    chainId: string,
  ) {
    return `${entityType}:${chainId}`
  }

  #residueVisibilityKey(
    entityType: string,
    chainId: string,
    authSeqId: number,
  ) {
    return `${entityType}:${chainId}:${authSeqId}`
  }

  #serializeTreeVisibility(): VoraModelSessionSnapshot['treeVisibility'] {
    const hiddenEntities = [] as string[]
    const hiddenChains = [] as string[]
    const hiddenResidues = [] as string[]

    for (const entity of this.#allEntities) {
      if (entity.component?.cell?.state.isHidden) {
        hiddenEntities.push(this.#entityVisibilityKey(entity))
        continue
      }

      for (const chain of entity.chains.values()) {
        if (chain.component?.cell?.state.isHidden) {
          hiddenChains.push(
            this.#chainVisibilityKey(entity.type, chain.chain),
          )
          continue
        }

        for (const residue of chain.residues) {
          if (residue.component?.cell?.state.isHidden) {
            hiddenResidues.push(
              this.#residueVisibilityKey(
                entity.type,
                chain.chain,
                residue.residue.authSeqId,
              ),
            )
          }
        }
      }
    }

    hiddenEntities.sort((a, b) => a.localeCompare(b))
    hiddenChains.sort((a, b) => a.localeCompare(b))
    hiddenResidues.sort((a, b) => a.localeCompare(b))

    return {
      hiddenEntities,
      hiddenChains,
      hiddenResidues,
    }
  }

  #polymerCartoonColorStateKey(
    state:
      | {
          mode: 'manual'
          colorHex: `#${string}`
        }
      | {
          mode: 'secondary'
        },
  ) {
    return state.mode === 'manual' ? `manual:${state.colorHex}` : 'secondary'
  }

  #serializePolymerCartoonColorStates(): VoraModelSessionSnapshot['polymerCartoonColors'] {
    const snapshot = [] as VoraModelSessionSnapshot['polymerCartoonColors']

    if (this.#polymerCartoonAllVisibleState != null) {
      snapshot.push(
        this.#polymerCartoonAllVisibleState.mode === 'manual'
          ? {
              scope: 'all-visible',
              mode: 'manual',
              colorHex: this.#polymerCartoonAllVisibleState.colorHex,
            }
          : {
              scope: 'all-visible',
              mode: 'secondary',
            },
      )
    }

    const grouped = new Map<
      string,
      {
        state:
          | {
              mode: 'manual'
              colorHex: `#${string}`
            }
          | {
              mode: 'secondary'
            }
        residuesByChain: Map<string, Set<number>>
      }
    >()

    for (const [residueKey, state] of this.#polymerCartoonStates.entries()) {
      const [chain, authSeqIdRaw] = residueKey.split(':')
      if (chain == null || chain.length === 0) continue
      const authSeqId = Number(authSeqIdRaw)
      if (!Number.isFinite(authSeqId)) continue
      if (
        this.#polymerCartoonAllVisibleState != null &&
        this.#polymerCartoonColorStateKey(this.#polymerCartoonAllVisibleState) ===
          this.#polymerCartoonColorStateKey(state)
      ) {
        continue
      }

      const groupKey = this.#polymerCartoonColorStateKey(state)
      const group = grouped.get(groupKey) ?? {
        state,
        residuesByChain: new Map<string, Set<number>>(),
      }
      grouped.set(groupKey, group)
      const ids = group.residuesByChain.get(chain) ?? new Set<number>()
      ids.add(authSeqId)
      group.residuesByChain.set(chain, ids)
    }

    for (const group of grouped.values()) {
      snapshot.push(
        group.state.mode === 'manual'
          ? {
              scope: 'partial',
              mode: 'manual',
              colorHex: group.state.colorHex,
              residuesByChain: this.#serializeResiduesByChainMap(group.residuesByChain),
            }
          : {
              scope: 'partial',
              mode: 'secondary',
              residuesByChain: this.#serializeResiduesByChainMap(group.residuesByChain),
            },
      )
    }

    return snapshot.sort((a, b) =>
      this.#polymerCartoonColorGroupKey(a).localeCompare(
        this.#polymerCartoonColorGroupKey(b),
      ),
    )
  }

  #getResiduesFromSnapshot(grouped: VoraModelGroupedResiduesSnapshot) {
    const allResidues = this.#allResidues().map((residue) => residue.residue)
    const byChain = new Map<string, Set<number>>(
      Object.entries(grouped).map(([chain, authSeqIds]) => [
        chain,
        new Set(this.#decodeResidueIdRanges(authSeqIds)),
      ]),
    )

    return allResidues.filter((residue) =>
      byChain.get(residue.chain)?.has(residue.authSeqId),
    )
  }

  #filterDeletedFromGroupedResidues(
    grouped: ReadonlyMap<string, readonly number[]>,
  ) {
    const filtered = new Map<string, number[]>()
    for (const [chain, authSeqIds] of grouped.entries()) {
      if (this.#deletedChainIds.has(chain)) continue
      const visibleAuthSeqIds = authSeqIds.filter(
        (authSeqId) => !this.isResidueDeletedByKey(chain, authSeqId),
      )
      if (visibleAuthSeqIds.length === 0) continue
      filtered.set(chain, visibleAuthSeqIds)
    }
    return filtered
  }

  #atomColorResidueKey(residue: Residue) {
    return `${residue.chain}:${residue.authSeqId}`
  }

  #allPolymerResidues() {
    return [
      ...this.protein.chains.values().toArray(),
      ...this.nucleic.chains.values().toArray(),
    ]
      .flatMap((chain) => chain.residues)
      .filter((residue) => !this.isResidueDeleted(residue.residue))
      .map((residue) => residue.residue)
  }

  async #applyPolymerCartoonColorSnapshot(
    polymerCartoonColors: VoraModelSessionSnapshot['polymerCartoonColors'],
  ) {
    const allVisibleState = polymerCartoonColors.find(
      (group) => group.scope === 'all-visible',
    )
    const partialGroups = polymerCartoonColors.filter(
      (group) => group.scope === 'partial',
    )
    const currentHasPartialOverrides = this.#polymerCartoonStates.size > 0
    const targetHasPartialOverrides = partialGroups.length > 0
    const targetStates = new Map<
      string,
      | {
          mode: 'manual'
          colorHex: `#${string}`
        }
      | {
          mode: 'secondary'
        }
    >()

    for (const grouped of partialGroups) {
      if (grouped.residuesByChain == null) continue
      const residues = this.#getResiduesFromSnapshot(grouped.residuesByChain)
      for (const residue of residues) {
        targetStates.set(
          this.#atomColorResidueKey(residue),
          grouped.mode === 'manual'
            ? {
                mode: 'manual',
                colorHex: grouped.colorHex!,
              }
            : {
                mode: 'secondary',
              },
        )
      }
    }

    if (allVisibleState == null && !targetHasPartialOverrides) {
      await this.#applyAllVisiblePolymerCartoonTheme({
        mode: 'reset',
      })
      this.#polymerCartoonAllVisibleState = undefined
      this.#polymerCartoonStates.clear()
      return
    }

    if (
      allVisibleState != null &&
      allVisibleState.mode === 'manual' &&
      !currentHasPartialOverrides &&
      !targetHasPartialOverrides
    ) {
      await this.#applyAllVisiblePolymerCartoonTheme({
        mode: 'manual',
        colorHex: allVisibleState.colorHex!,
      })
      this.#polymerCartoonAllVisibleState = {
        mode: 'manual',
        colorHex: allVisibleState.colorHex!,
      }
      this.#polymerCartoonStates.clear()
      return
    }

    await this.#applyAllVisiblePolymerCartoonTheme({
      mode: 'reset',
    })

    if (allVisibleState != null) {
      if (allVisibleState.mode === 'manual') {
        await this.#applyAllVisiblePolymerCartoonTheme({
          mode: 'manual',
          colorHex: allVisibleState.colorHex!,
        })
      } else {
        await this.#applyAllVisiblePolymerCartoonSecondaryRepr()
      }
    }

    for (const group of partialGroups) {
      if (group.residuesByChain == null) continue
      if (group.mode === 'manual') {
        await this.#applyPolymerCartoonTheme(group.residuesByChain, {
          mode: 'manual',
          colorHex: group.colorHex!,
        })
      } else {
        const residues = this.#getResiduesFromSnapshot(group.residuesByChain)
        await this.#applyPolymerCartoonSecondaryRepr(residues)
      }
      await this.#yieldToBrowser()
    }

    this.#polymerCartoonAllVisibleState =
      allVisibleState == null
        ? undefined
        : allVisibleState.mode === 'manual'
          ? {
              mode: 'manual',
              colorHex: allVisibleState.colorHex!,
            }
          : {
              mode: 'secondary',
            }
    this.#polymerCartoonStates.clear()
    for (const [key, state] of targetStates.entries()) {
      this.#polymerCartoonStates.set(key, state)
    }
  }

  async #applyAtomColorSnapshot(
    atomColors: VoraModelSessionSnapshot['atomColors'],
  ) {
    const allVisibleState = atomColors.find((group) => group.scope === 'all-visible')
    const partialGroups = atomColors.filter((group) => group.scope === 'partial')
    const currentHasPartialOverrides = this.#atomColorStates.size > 0
    const targetHasPartialOverrides = partialGroups.length > 0
    const targetStates = new Map<
      string,
      {
        colorHex: `#${string}`
        carbonOnly: boolean
      }
    >()

    for (const grouped of partialGroups) {
      if (grouped.residuesByChain == null) continue
      const residues = this.#getResiduesFromSnapshot(grouped.residuesByChain)
      for (const residue of residues) {
        targetStates.set(this.#atomColorResidueKey(residue), {
          colorHex: grouped.colorHex,
          carbonOnly: grouped.carbonOnly,
        })
      }
    }

    if (allVisibleState == null && !targetHasPartialOverrides) {
      await this.#applyAllVisibleAtomColorTheme({
        mode: 'reset',
      })
      this.#atomColorAllVisibleState = undefined
      this.#atomColorStates.clear()
      return
    }

    // 가장 흔한 케이스: 전체 구조 단일 색상만 바뀐 경우
    // reset 없이 바로 전체 색상만 다시 적용하면 훨씬 가볍다.
    if (
      allVisibleState != null &&
      !currentHasPartialOverrides &&
      !targetHasPartialOverrides
    ) {
      await this.#applyAllVisibleAtomColorTheme({
        mode: 'color',
        colorHex: allVisibleState.colorHex,
        carbonOnly: allVisibleState.carbonOnly,
      })
      this.#atomColorAllVisibleState = {
        colorHex: allVisibleState.colorHex,
        carbonOnly: allVisibleState.carbonOnly,
      }
      this.#atomColorStates.clear()
      return
    }

    const allResidues = this.#allResidues().map((item) => item.residue)
    const resetGrouped = this.#serializeResiduesByChainMap(
      this.#toResiduesByChainMap(allResidues),
    )
    if (Object.keys(resetGrouped).length > 0) {
      await this.#applyAtomColorTheme(resetGrouped, { mode: 'reset' })
    }

    if (allVisibleState != null) {
      await this.#applyAtomColorTheme(resetGrouped, {
        mode: 'color',
        colorHex: allVisibleState.colorHex,
        carbonOnly: allVisibleState.carbonOnly,
      })
    }
    for (const group of partialGroups) {
      if (group.residuesByChain == null) continue
      await this.#applyAtomColorTheme(group.residuesByChain, {
        mode: 'color',
        colorHex: group.colorHex,
        carbonOnly: group.carbonOnly,
      })
      await this.#yieldToBrowser()
    }

    this.#atomColorAllVisibleState =
      allVisibleState == null
        ? undefined
        : {
            colorHex: allVisibleState.colorHex,
            carbonOnly: allVisibleState.carbonOnly,
          }
    this.#atomColorStates.clear()
    for (const [key, state] of targetStates.entries()) {
      this.#atomColorStates.set(key, state)
    }
  }

  async #applyAtomColorTheme(
    grouped: VoraModelGroupedResiduesSnapshot,
    theme:
      | {
          mode: 'color'
          colorHex: `#${string}`
          carbonOnly: boolean
        }
      | {
          mode: 'reset'
        },
  ) {
    const targets = this.#vm.plugin.managers.structure.hierarchy.current.structures.filter(
      (structure) => structure.cell.transform.ref === this.structure.ref,
    )
    if (targets.length === 0) return

    const chunks = this.#chunkGroupedResiduesSnapshot(grouped)
    if (chunks.length === 0) return

    for (const chunk of chunks) {
      const residuesByChain = new Map<string, number[]>(
        Object.entries(chunk).map(([chain, encodedAuthSeqIds]) => [
          chain,
          this.#decodeResidueIdRanges(encodedAuthSeqIds),
        ]),
      )
      if (residuesByChain.size === 0) continue

      const residueSelection = inMultiChainResidues(residuesByChain)
      const selection =
        theme.mode === 'color' && theme.carbonOnly
          ? VoraSSQOperators.Intersect(
              residueSelection,
              VoraStructureSelectionQueries.Carbon,
            )
          : residueSelection

      await this.#vm.plugin.managers.structure.component.applyTheme(
        {
          action:
            theme.mode === 'color'
              ? {
                  name: 'color',
                  params: { color: Color.fromHexStyle(theme.colorHex) },
                }
              : {
                  name: 'resetColor',
                  params: {},
                },
          representations: ['line', 'ball-and-stick', 'spacefill'],
          selection,
        },
        targets,
      )
      await this.#yieldToBrowser()
    }
  }

  async #applyAllVisibleAtomColorTheme(
    theme:
      | {
          mode: 'color'
          colorHex: `#${string}`
          carbonOnly: boolean
        }
      | {
          mode: 'reset'
        },
  ) {
    const targets = this.#vm.plugin.managers.structure.hierarchy.current.structures.filter(
      (structure) => structure.cell.transform.ref === this.structure.ref,
    )
    if (targets.length === 0) return

    await this.#vm.plugin.managers.structure.component.applyTheme(
      {
        action:
          theme.mode === 'reset'
            ? { name: 'resetColor', params: {} }
            : {
                name: 'color',
                params: {
                  color: Color.fromHexStyle(theme.colorHex),
                },
              },
        representations: ['line', 'ball-and-stick', 'spacefill'],
        selection: theme.mode === 'color' && theme.carbonOnly
          ? VoraStructureSelectionQueries.Carbon
          : StructureSelectionQueries.all,
      },
      targets,
    )
  }

  async #applyPolymerCartoonTheme(
    grouped: VoraModelGroupedResiduesSnapshot,
    theme:
      | {
          mode: 'manual'
          colorHex: `#${string}`
        }
      | {
          mode: 'reset'
        },
  ) {
    const targets = this.#vm.plugin.managers.structure.hierarchy.current.structures.filter(
      (structure) => structure.cell.transform.ref === this.structure.ref,
    )
    if (targets.length === 0) return

    const chunks = this.#chunkGroupedResiduesSnapshot(grouped)
    if (chunks.length === 0) return

    for (const chunk of chunks) {
      const residuesByChain = new Map<string, number[]>(
        Object.entries(chunk).map(([chain, encodedAuthSeqIds]) => [
          chain,
          this.#decodeResidueIdRanges(encodedAuthSeqIds),
        ]),
      )
      if (residuesByChain.size === 0) continue

      await this.#vm.plugin.managers.structure.component.applyTheme(
        {
          action:
            theme.mode === 'manual'
              ? {
                  name: 'color',
                  params: { color: Color.fromHexStyle(theme.colorHex) },
                }
              : {
                  name: 'resetColor',
                  params: {},
                },
          representations: ['cartoon'],
          selection: inMultiChainResidues(residuesByChain),
        },
        targets,
      )
      await this.#yieldToBrowser()
    }
  }

  async #applyAllVisiblePolymerCartoonTheme(
    theme:
      | {
          mode: 'manual'
          colorHex: `#${string}`
        }
      | {
          mode: 'reset'
        },
  ) {
    const targets = this.#vm.plugin.managers.structure.hierarchy.current.structures.filter(
      (structure) => structure.cell.transform.ref === this.structure.ref,
    )
    if (targets.length === 0) return

    await this.#vm.plugin.managers.structure.component.applyTheme(
      {
        action:
          theme.mode === 'manual'
            ? {
                name: 'color',
                params: { color: Color.fromHexStyle(theme.colorHex) },
              }
            : {
                name: 'resetColor',
                params: {},
              },
        representations: ['cartoon'],
        selection: VoraStructureSelectionQueries.ProteinNucleic,
      },
      targets,
    )
  }

  async #applyPolymerCartoonSecondaryRepr(residues: readonly Residue[]) {
    const grouped = this.#serializeResiduesByChainMap(
      this.#toResiduesByChainMap(residues),
    )
    if (Object.keys(grouped).length === 0) return

    await this.#applyPolymerCartoonTheme(grouped, {
      mode: 'reset',
    })

    const targets = this.#allPolymerResidues()
      .filter((residue) =>
        residues.some(
          (target) =>
            target.chain === residue.chain && target.authSeqId === residue.authSeqId,
        ),
      )
    if (targets.length === 0) return

    await new Promise<void>((resolve) => {
      this.#vm.managers.camera.updateOnPaused(
        (update) => {
          for (const residue of targets) {
            const cartoonResidue =
              this.protein.chains
                .get(residue.chain)
                ?.residues.find((r) => r.residue.authSeqId === residue.authSeqId) ??
              this.nucleic.chains
                .get(residue.chain)
                ?.residues.find((r) => r.residue.authSeqId === residue.authSeqId)
            cartoonResidue?.buildCartoonSecondaryStructureRepr(update)
          }
        },
        () => resolve(),
      )
    })
  }

  async #applyAllVisiblePolymerCartoonSecondaryRepr() {
    await this.#applyAllVisiblePolymerCartoonTheme({
      mode: 'reset',
    })
    const targets = this.#allPolymerResidues()
    if (targets.length === 0) return

    await new Promise<void>((resolve) => {
      this.#vm.managers.camera.updateOnPaused(
        (update) => {
          for (const residue of targets) {
            const cartoonResidue =
              this.protein.chains
                .get(residue.chain)
                ?.residues.find((r) => r.residue.authSeqId === residue.authSeqId) ??
              this.nucleic.chains
                .get(residue.chain)
                ?.residues.find((r) => r.residue.authSeqId === residue.authSeqId)
            cartoonResidue?.buildCartoonSecondaryStructureRepr(update)
          }
        },
        () => resolve(),
      )
    })
  }

  async #applyTreeVisibilitySnapshot(
    treeVisibility: VoraModelSessionSnapshot['treeVisibility'],
  ) {
    const previousTreeVisibility = this.#serializeTreeVisibility()
    await this.#applyTreeVisibilitySnapshotForEntities(
      previousTreeVisibility,
      treeVisibility,
      this.#allEntities,
    )
  }

  async #applyTreeVisibilitySnapshotForEntities(
    previousTreeVisibility: VoraModelSessionSnapshot['treeVisibility'],
    treeVisibility: VoraModelSessionSnapshot['treeVisibility'],
    entities: readonly {
      type: string
      chains: Map<string, { chain: string; component?: Component; residues: any[]; setSubtreeVisibility: (visible: boolean) => void }>
    }[],
  ) {
    const hiddenEntities = new Set(treeVisibility.hiddenEntities)
    const hiddenChains = new Set(treeVisibility.hiddenChains)
    const hiddenResidues = new Set(treeVisibility.hiddenResidues)

    for (const entity of entities) {
      const entityKey = entity.type
      for (const chain of entity.chains.values()) {
        if (chain.component == null) continue
        const chainVisible =
          !hiddenEntities.has(entityKey) &&
          !hiddenChains.has(this.#chainVisibilityKey(entityKey, chain.chain))
        chain.setSubtreeVisibility(chainVisible)
        if (!chainVisible) continue
        for (const residue of chain.residues) {
          if (residue.component == null) continue
          const residueVisible = !hiddenResidues.has(
            this.#residueVisibilityKey(
              entityKey,
              chain.chain,
              residue.residue.authSeqId,
            ),
          )
          residue.setSubtreeVisibility(residueVisible)
        }
      }
    }

    await this.#syncTreeHiddenResidueMask(previousTreeVisibility, treeVisibility)
  }

  async #yieldToBrowser() {
    if (typeof window !== 'undefined' && 'scheduler' in window) {
      // @ts-expect-error scheduler typing is not available in TS lib yet
      await window.scheduler.yield()
      return
    }
    await Promise.resolve()
  }

  #chunkGroupedResiduesSnapshot(
    grouped: VoraModelGroupedResiduesSnapshot,
    maxResiduesPerChunk = 200,
  ) {
    const chunks = [] as VoraModelGroupedResiduesSnapshot[]
    let current = {} as VoraModelGroupedResiduesSnapshot
    let currentCount = 0

    for (const [chain, encodedAuthSeqIds] of Object.entries(grouped)) {
      const authSeqIds = this.#decodeResidueIdRanges(encodedAuthSeqIds)
      let start = 0
      while (start < authSeqIds.length) {
        const remain = maxResiduesPerChunk - currentCount
        const take = Math.max(1, Math.min(remain, authSeqIds.length - start))
        const sliced = authSeqIds.slice(start, start + take)

        if (sliced.length > 0) {
          const existing = current[chain]
          const merged = existing == null
            ? sliced
            : this.#decodeResidueIdRanges(existing).concat(sliced)
          current[chain] = this.#encodeResidueIdRanges(merged)
          currentCount += sliced.length
        }

        start += take

        if (currentCount >= maxResiduesPerChunk) {
          chunks.push(current)
          current = {}
          currentCount = 0
        }
      }
    }

    if (currentCount > 0) {
      chunks.push(current)
    }

    return chunks
  }

  async #rerenderGroupedLabels() {
    for (const group of this.#groupedLabelGroups?.get('residue') ?? []) {
      await this.#renderGroupedLabelGroup('residue', group)
    }
    for (const group of this.#groupedLabelGroups?.get('element') ?? []) {
      await this.#renderGroupedLabelGroup('element', group)
    }
  }

  async #rerenderGroupedAtomReprs() {
    for (const group of this.#groupedLineGroups ?? []) {
      await this.#renderGroupedAtomLineGroup(group)
    }
    for (const group of this.#groupedBallAndStickGroups ?? []) {
      await this.#renderGroupedAtomBallAndStickGroup(group)
    }
    for (const group of this.#groupedSpacefillGroups ?? []) {
      await this.#renderGroupedAtomSpacefillGroup(group)
    }
    for (const [level, groups] of this.#groupedStickGroups?.entries() ?? []) {
      for (const group of groups) {
        await this.#renderGroupedStickGroup(level, group)
      }
    }
  }

  #encodeResidueIdRanges(authSeqIds: readonly number[]) {
    if (authSeqIds.length === 0) return ''
    const sorted = Array.from(new Set(authSeqIds)).sort((a, b) => a - b)
    const ranges = [] as string[]
    let start = sorted[0]!
    let end = start

    for (let i = 1; i < sorted.length; i += 1) {
      const value = sorted[i]!
      if (value === end + 1) {
        end = value
        continue
      }
      ranges.push(start === end ? `${start}` : `${start}-${end}`)
      start = value
      end = value
    }
    ranges.push(start === end ? `${start}` : `${start}-${end}`)
    return ranges.join(',')
  }

  #decodeResidueIdRanges(encoded: string) {
    if (encoded.length === 0) return []
    const values = [] as number[]
    for (const part of encoded.split(',')) {
      const trimmed = part.trim()
      if (trimmed.length === 0) continue
      const [startRaw, endRaw] = trimmed.split('-')
      const start = Number(startRaw)
      const end = endRaw == null ? start : Number(endRaw)
      if (Number.isNaN(start) || Number.isNaN(end)) continue
      for (let value = start; value <= end; value += 1) {
        values.push(value)
      }
    }
    return values
  }

  #groupedResiduesSnapshotKey(grouped: VoraModelGroupedResiduesSnapshot) {
    return Object.entries(grouped)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([chain, encoded]) => `${chain}:${encoded}`)
      .join('|')
  }

  #groupedSnapshotListKey(groups: readonly VoraModelGroupedResiduesSnapshot[]) {
    return groups
      .map((group) => this.#groupedResiduesSnapshotKey(group))
      .sort((a, b) => a.localeCompare(b))
      .join('||')
  }

  #deletedSnapshotKey(snapshot: VoraModelSessionSnapshot['deleted']) {
    return [
      snapshot.chains.join(','),
      this.#groupedResiduesSnapshotKey(snapshot.residuesByChain),
      snapshot.atoms.join(','),
    ].join('||')
  }

  #countDeletedResiduesSnapshot(
    snapshot:
      | VoraModelSessionSnapshot['deleted']
      | VoraModelDeleteHistorySnapshot['deleted'],
  ) {
    return Object.values(snapshot.residuesByChain).reduce(
      (sum, encoded) => sum + this.#decodeResidueIdRanges(encoded).length,
      0,
    )
  }

  #shouldRerenderGroupedAfterDeleteSnapshotChange(
    previous:
      | VoraModelSessionSnapshot['deleted']
      | VoraModelDeleteHistorySnapshot['deleted'],
    next:
      | VoraModelSessionSnapshot['deleted']
      | VoraModelDeleteHistorySnapshot['deleted'],
  ) {
    if (previous.chains.join('|') !== next.chains.join('|')) return false
    if (previous.atoms.length > 0 || next.atoms.length > 0) return false

    const previousResidues = this.#countDeletedResiduesSnapshot(previous)
    const nextResidues = this.#countDeletedResiduesSnapshot(next)
    const deltaResidues = Math.abs(nextResidues - previousResidues)
    return deltaResidues > 0 && deltaResidues <= VoraModel.GROUPED_REPR_SYNC_RESIDUE_LIMIT
  }

  #labelsSnapshotKey(snapshot: VoraModelSessionSnapshot['labels']) {
    return [
      this.#groupedSnapshotListKey(snapshot.residue),
      this.#groupedSnapshotListKey(snapshot.element),
    ].join('||')
  }

  #atomReprsSnapshotKey(snapshot: VoraModelSessionSnapshot['atomReprs']) {
    return [
      this.#groupedSnapshotListKey(snapshot.line),
      this.#groupedSnapshotListKey(snapshot.ballAndStick),
      this.#groupedSnapshotListKey(snapshot.spacefill),
      this.#stickSnapshotKey(snapshot.stick),
    ].join('||')
  }

  #stickSnapshotKey(snapshot: VoraModelSessionSnapshot['atomReprs']['stick']) {
    return snapshot
      .map(
        (group) =>
          `${group.level}:${this.#groupedResiduesSnapshotKey(group.residuesByChain)}`,
      )
      .sort((a, b) => a.localeCompare(b))
      .join('||')
  }

  #atomColorGroupKey(group: VoraModelSessionSnapshot['atomColors'][number]) {
    return [
      group.scope,
      group.colorHex,
      group.carbonOnly ? 'carbon' : 'all',
      group.residuesByChain == null
        ? ''
        : this.#groupedResiduesSnapshotKey(group.residuesByChain),
    ].join(':')
  }

  #atomColorSnapshotKey(snapshot: VoraModelSessionSnapshot['atomColors']) {
    return snapshot.map((group) => this.#atomColorGroupKey(group)).join('||')
  }

  #polymerCartoonColorGroupKey(
    group: VoraModelSessionSnapshot['polymerCartoonColors'][number],
  ) {
    return [
      group.scope,
      group.mode,
      group.colorHex ?? '',
      group.residuesByChain == null
        ? ''
        : this.#groupedResiduesSnapshotKey(group.residuesByChain),
    ].join(':')
  }

  #polymerCartoonColorSnapshotKey(
    snapshot: VoraModelSessionSnapshot['polymerCartoonColors'],
  ) {
    return snapshot
      .map((group) => this.#polymerCartoonColorGroupKey(group))
      .join('||')
  }

  #treeVisibilitySnapshotKey(
    snapshot: VoraModelSessionSnapshot['treeVisibility'],
  ) {
    return [
      snapshot.hiddenEntities.join('|'),
      snapshot.hiddenChains.join('|'),
      snapshot.hiddenResidues.join('|'),
    ].join('||')
  }

  buildDefaultRepr(reprs: StateBuilder.Root) {
    for (const buildStep of this.getDefaultReprBuildSteps()) {
      buildStep(reprs)
    }
  }

  async rebuildDefaultRepr() {
    const hasSchduler = 'scheduler' in window
    const steps = this.getDefaultReprBuildSteps()
    const commitSize = this.defaultReprCommitSize

    for (let i = 0; i < steps.length; i += commitSize) {
      const reprs = this.#vm.plugin.build()
      const batch = steps.slice(i, i + commitSize)
      for (const step of batch) step(reprs)

      await reprs.commit()

      if (hasSchduler) {
        // @ts-expect-error ts has no type about scheduler
        await window.scheduler.yield()
      }
    }

    // rebuildDefaultRepr 은 entry.color 기반으로 repr 을 재생성하므로
    // 이전에 사용자가 적용한 색상/secondary 상태를 다시 덮어써야 한다.
    await this.#reapplyPolymerCartoonColorState()
  }

  async #reapplyPolymerCartoonColorState() {
    if (this.#polymerCartoonAllVisibleState == null && this.#polymerCartoonStates.size === 0) return
    const snapshot = this.#serializePolymerCartoonColorStates()
    await this.#applyPolymerCartoonColorSnapshot(snapshot)
  }

  async #reapplyAtomColorState() {
    if (this.#atomColorAllVisibleState == null && this.#atomColorStates.size === 0) return
    const snapshot = this.#serializeAtomColorStates()
    await this.#applyAtomColorSnapshot(snapshot)
  }

  get defaultReprCommitSize() {
    const residueCount = this.protein.chains
      .values()
      .toArray()
      .reduce(
        (sum, chain) => sum + (chain.residueCount ?? chain.residues.length),
        0,
      )
    return residueCount >= 100000 ? 1 : 8
  }

  getDefaultReprBuildSteps() {
    const buildSteps = [] as ((reprs: StateBuilder.Root) => void)[]
    const chainOnlyLargeMode =
      this.metadata.largeStructureAuto &&
      this.#vm.managers.structure.chainOnlyMode.value

    if (chainOnlyLargeMode) {
      // 대형(chain-only) 모드에서는 엔티티 그룹 컴포넌트가 여러 체인을 묶고 있어
      // 삭제된 체인이 다시 그려질 수 있으므로 체인 컴포넌트 기준으로 빌드한다.
      this.protein.chains.forEach((chain) => {
        if (this.isChainDeleted(chain.chain)) return
        const seed = chain.residues.find(
          (residue) => !this.isResidueDeleted(residue.residue),
        )
        if (!seed) return
        buildSteps.push((reprs) => seed.buildDefaultReprOn(reprs, chain.component))
      })

      this.nucleic.chains.forEach((chain) => {
        if (this.isChainDeleted(chain.chain)) return
        const seed = chain.residues.find(
          (residue) => !this.isResidueDeleted(residue.residue),
        )
        if (!seed) return
        buildSteps.push((reprs) => seed.buildDefaultReprOn(reprs, chain.component))
      })
    } else {
      // Build default cartoon at chain level.
      this.protein.chains.forEach((c) => {
        if (this.isChainDeleted(c.chain)) return
        const seed = c.residues.find((residue) => !this.isResidueDeleted(residue.residue))
        if (!seed) return

        const targets = c.defaultReprComponents ?? [c.component]
        for (const target of targets) {
          buildSteps.push((reprs) => seed.buildDefaultReprOn(reprs, target))
        }
      })

      this.nucleic.chains.forEach((c) => {
        if (this.isChainDeleted(c.chain)) return
        const seed = c.residues.find((residue) => !this.isResidueDeleted(residue.residue))
        if (!seed) return

        const targets = c.defaultReprComponents ?? [c.component]
        for (const target of targets) {
          buildSteps.push((reprs) => seed.buildDefaultReprOn(reprs, target))
        }
      })
    }

    this.ligand.chains.forEach((c) =>
      c.residues.forEach((r) =>
        this.isResidueDeleted(r.residue)
          ? undefined
          : buildSteps.push((reprs) => r.buildDefaultRepr(reprs)),
      ),
    )

    this.lipid.chains.forEach((c) =>
      c.residues.forEach((r) =>
        this.isResidueDeleted(r.residue)
          ? undefined
          : buildSteps.push((reprs) => r.buildDefaultRepr(reprs)),
      ),
    )
    this.ion.chains.forEach((c) =>
      c.residues.forEach((r) =>
        this.isResidueDeleted(r.residue)
          ? undefined
          : buildSteps.push((reprs) => r.buildDefaultRepr(reprs)),
      ),
    )

    this.water.chains.forEach((c) =>
      c.residues.forEach((r) =>
        this.isResidueDeleted(r.residue)
          ? undefined
          : buildSteps.push((reprs) => r.buildDefaultRepr(reprs)),
      ),
    )

    return buildSteps
  }

  _refreshSelection() {
    const indices = (() => {
      const selectionEntry =
        this.#vm.plugin.managers.structure.selection.entries.get(
          this.structure.ref,
        )

      return selectionEntry == null
        ? []
        : selectionEntry.selection.elements
            .flatMap(({ indices, unit }) => {
              return OrderedSet.toArray(indices).map((i) => unit.elements[i])
            })
            .filter((v) => v != null)
    })()

    const entities = this.#allEntities.filter((e) => e.component != null)

    for (const entity of entities) entity._refreshSelection(new Set(indices))

    if (entities.every((e) => e.selection.state === 'all')) {
      this.selection.state = 'all'
    } else if (entities.every((e) => e.selection.state === 'none')) {
      this.selection.state = 'none'
    } else {
      this.selection.state = 'partial'
    }
  }

  [Symbol.dispose]() {
    this.#cancelScheduledRelease()
    this.#subscriptions.forEach((sub) => sub.unsubscribe())
    this.#subscriptions.clear()
    this.changed.complete()
  }
}
