import { type StructureSelectionQuery } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'
import type { Component } from '../../types'
import type { VoraMolstar } from '../../VoraMolstar'
import { type VoraChain, type VoraChainCtorParams } from './VoraChain'
import type { VoraResidue } from './VoraResidue'
import { mapAndExistsAsync } from '../../utils/async'
import type { ElementIndex } from 'molstar/lib/mol-model/structure'
import type { VoraModel } from './VoraModel'
import { inChains } from '../query'
import type { StateBuilder } from 'molstar/lib/mol-state'

abstract class VoraEntity<
  VoraChainWithType extends VoraChain<VoraResidueWithType>,
  VoraResidueWithType extends VoraResidue,
> {
  static readonly DEFAULT_REPR_CHAIN_GROUP_TRIGGER = 100
  static readonly DEFAULT_REPR_CHAIN_GROUP_SIZE = 32
  static readonly DEFAULT_REPR_CHAIN_GROUP_MAX_RESIDUES = 6000
  static readonly DEFAULT_REPR_CHAIN_GROUP_MAX_ELEMENTS = 45000

  readonly component!: Component
  readonly defaultReprComponents!: Component[]

  readonly selection = {
    state: 'none' as 'none' | 'partial' | 'all',
  }

  readonly chains = new Map<string, VoraChainWithType>()
  protected readonly vm: VoraMolstar
  protected readonly model: VoraModel
  protected readonly initialized: Promise<this>

  constructor(vm: VoraMolstar, entry: VoraModel) {
    this.vm = vm
    this.model = entry
    this.initialized = this.#initialize()
  }

  async #initialize() {
    const { structure, chains } = this.model

    const component =
      await this.vm.plugin.builders.structure.tryCreateComponentFromSelection(
        structure,
        this.query,
        this.query.label,
        undefined, // params
      )

    // @ts-expect-error asyncronous component creation
    this.component = component

    if (this.component == null) {
      return this
    }

    await mapAndExistsAsync(chains, (chain) =>
      this.createChain(this.vm, this.model, this.component, this, chain),
    ).then((comps) => comps.forEach((c) => this.chains.set(c.chain, c)))

    const defaultReprComponents = await this.#createDefaultReprComponents()
    // @ts-expect-error asynchronous component creation
    this.defaultReprComponents = defaultReprComponents

    return this
  }

  async #createDefaultReprComponents() {
    const chainIds = this.chains.keys().toArray()
    if (
      chainIds.length < VoraEntity.DEFAULT_REPR_CHAIN_GROUP_TRIGGER ||
      this.component == null
    ) {
      return [this.component]
    }
    const chainGroupSize = VoraEntity.DEFAULT_REPR_CHAIN_GROUP_SIZE
    const maxResiduesPerGroup = VoraEntity.DEFAULT_REPR_CHAIN_GROUP_MAX_RESIDUES
    const maxElementsPerGroup = VoraEntity.DEFAULT_REPR_CHAIN_GROUP_MAX_ELEMENTS

    const chainGroups = [] as string[][]
    let pendingChainIds = [] as string[]
    let pendingResidueCount = 0
    let pendingElementCount = 0

    for (const chainId of chainIds) {
      const chain = this.chains.get(chainId)
      const chainResidueCount = chain == null ? 0 : chain.residues.length
      const chainElementCount =
        chain?.component?.data?.units.reduce(
          (sum, unit) => sum + unit.elements.length,
          0,
        ) ?? 0

      const exceedsChainLimit = pendingChainIds.length >= chainGroupSize
      const exceedsResidueLimit =
        pendingChainIds.length > 0 &&
        pendingResidueCount + chainResidueCount > maxResiduesPerGroup
      const exceedsElementLimit =
        pendingChainIds.length > 0 &&
        pendingElementCount + chainElementCount > maxElementsPerGroup

      if (exceedsChainLimit || exceedsResidueLimit || exceedsElementLimit) {
        chainGroups.push(pendingChainIds)
        pendingChainIds = []
        pendingResidueCount = 0
        pendingElementCount = 0
      }

      pendingChainIds.push(chainId)
      pendingResidueCount += chainResidueCount
      pendingElementCount += chainElementCount
    }

    if (pendingChainIds.length > 0) {
      chainGroups.push(pendingChainIds)
    }

    const chunks: Component[] = []
    for (let i = 0; i < chainGroups.length; i++) {
      const chunkChainIds = chainGroups[i]!
      const query = inChains(chunkChainIds)
      const chunkComponent =
        await this.vm.plugin.builders.structure.tryCreateComponentFromSelection(
          this.component,
          query,
          `${this.type}-chains-${i + 1}`,
          undefined,
        )

      if (chunkComponent == null) continue

      this.vm.plugin.state.data.updateCellState(chunkComponent.ref, {
        isCollapsed: true,
      })
      chunks.push(chunkComponent)
    }

    return chunks.length > 0 ? chunks : [this.component]
  }

  get visible(): boolean | 'indeterminate' {
    if (this.component?.cell?.state.isHidden) {
      return false
    }
    const chainViews = this.chains
      .values()
      .filter((chain) =>
        this.model.hasVisibleResiduesInChain(
          chain.chain,
          chain.residues.length,
        ),
      )
      .toArray()
    if (chainViews.length === 0) {
      return false
    }
    const visibles = chainViews.map((c) => c.visible)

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

  get exportName() {
    return `${this.model.exportName}_${this.type}`
  }

  buildRepr(
    builder: StateBuilder.Root,
    props: StructureRepresentationBuiltInProps,
    tag = this.type,
  ) {
    const repr =
      this.vm.plugin.builders.structure.representation.buildRepresentation(
        builder,
        this.component,
        props,
        { tag, initialState: { isHidden: false } },
      )

    if (repr == null) return

    this.vm.plugin.state.data.updateCellState(repr.ref, { isHidden: false })
    return repr
  }

  buildDefaultRepr(
    builder: StateBuilder.Root,
    _opts?: BuildDefaultReprOptions,
  ) {
    return this.buildRepr(
      builder,
      this.defaultEntityReprProps,
      this.defaultEntityReprTag,
    )
  }

  clearRepr(_builder?: StateBuilder.Root) {
    const componentRef = this.component?.cell?.transform.ref
    if (componentRef == null) return

    const hierarchy = this.vm.plugin.managers.structure.hierarchy
    const structures = [
      ...hierarchy.current.structures,
      ...hierarchy.selection.structures,
    ]

    const reprs = structures
      .flatMap((structure) => structure.components ?? [])
      .filter(
        (component: any) => component?.cell?.transform?.ref === componentRef,
      )
      .flatMap((component: any) => component.representations ?? [])

    const seen = new Set<string>()
    for (const repr of reprs as any[]) {
      const ref = repr?.cell?.transform.ref
      if (ref == null || seen.has(ref)) continue
      seen.add(ref)
      this.vm.plugin.state.data.updateCellState(ref, { isHidden: true })
    }
  }

  setSubtreeVisibility(visible: boolean) {
    if (this.component == null) return
    this.vm.cmd.setSubtreeVisibility(this.component, visible)
  }
  toggleVisiblity() {
    this.vm.cmd.toggleVisibility(this.component)
  }

  toggleCollapsed() {
    this.vm.cmd.toggleCollapsed(this.component)
  }

  _refreshSelection(indices: Set<ElementIndex>) {
    const effectiveIdxs = new Set(
      this.component.data!.units.flatMap((u) => Array.from(u.elements)),
    ).intersection(indices)

    let state = 0 as number | 'partial'
    for (const chain of this.chains.values()) {
      chain._refreshSelection(effectiveIdxs)

      if (state !== 'partial') {
        switch (chain.selection.state) {
          case 'all':
            state++
            break
          case 'partial':
            state = 'partial'
            break
        }
      }
    }

    this.selection.state =
      state === 0 ? 'none' : state === this.chains.size ? 'all' : 'partial'
  }

  abstract get type(): string
  protected abstract get defaultEntityReprProps(): StructureRepresentationBuiltInProps
  protected get defaultEntityReprTag(): string {
    return `${this.type}-default`
  }
  protected abstract get query(): StructureSelectionQuery
  protected abstract createChain(
    ...params: VoraChainCtorParams<VoraResidueWithType>
  ): Promise<VoraChainWithType | undefined>
}

type BuildDefaultReprOptions = {
  protein?: {
    showPolymerGap?: boolean
  }
  nucleic?: {
    showPolymerGap?: boolean
  }
  ligand?: {
    simplified?: boolean
    residueThreshold?: number
    targetResidues?: readonly VoraResidue[]
  }
  water?: {
    simplified?: boolean
    residueThreshold?: number
    targetResidues?: readonly VoraResidue[]
  }
  ion?: {
    simplified?: boolean
    residueThreshold?: number
    targetResidues?: readonly VoraResidue[]
  }
  lipid?: {
    simplified?: boolean
    residueThreshold?: number
    targetResidues?: readonly VoraResidue[]
  }
}

type VoraEntityCtorParams = ConstructorParameters<typeof VoraEntity>

export { VoraEntity, type VoraEntityCtorParams, type BuildDefaultReprOptions }
