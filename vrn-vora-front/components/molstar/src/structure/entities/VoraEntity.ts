import { type StructureSelectionQuery } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'
import type { Component } from '../../types'
import type { VoraMolstar } from '../../VoraMolstar'
import { type VoraChain, type VoraChainCtorParams } from './VoraChain'
import type { VoraResidue } from './VoraResidue'
import { mapAndExistsAsync } from '../../utils/async'
import type { ElementIndex } from 'molstar/lib/mol-model/structure'
import type { VoraModel } from './VoraModel'
import type { StateBuilder } from 'molstar/lib/mol-state'

abstract class VoraEntity<
  VoraChainWithType extends VoraChain<VoraResidueWithType>,
  VoraResidueWithType extends VoraResidue,
> {
  readonly component!: Component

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

    await mapAndExistsAsync(chains, (chain) =>
      this.createChain(this.vm, this.model, this.component, this, chain),
    ).then((comps) => comps.forEach((c) => this.chains.set(c.chain, c)))

    return this
  }

  get visible(): boolean | 'indeterminate' {
    const visibles = this.chains.values().map((c) => c.visible)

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
