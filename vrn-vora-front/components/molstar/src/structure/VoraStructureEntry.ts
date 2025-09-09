import { StateObjectRef } from 'molstar/lib/mol-state'
import type { Data, Trajectory, Model, Structure } from '../types'
import type { VoraMolstar } from '../VoraMolstar'
import { getChainEntries } from './chain'
import { Subject, type Subscription } from 'rxjs'
import { PluginCommands } from 'molstar/lib/mol-plugin/commands'
import { VoraProteinEntity } from './entities/Protein'
import { VoraNucleicEntity } from './entities/Nucleic'
import { VoraLigandEntity } from './entities/Ligand'
import { VoraLipidEntity } from './entities/Lipid'
import { VoraIonEntity } from './entities/Ion'
import { VoraWaterEntity } from './entities/Water'
import type { Color } from 'molstar/lib/mol-util/color'
import { OrderedSet } from 'molstar/lib/mol-data/int'

type SupportedStructureChemicalFormat = 'mmcif' | 'pdb' | 'sdf'

export class VoraStructureEntry {
  static async create(
    vm: VoraMolstar,
    data: Data,
    format: SupportedStructureChemicalFormat,
    color: Color,
  ) {
    const entry = new VoraStructureEntry(vm, data, format, color)
    await entry.#initializeEntities()
    entry.#subscribeEvents()
    return entry
  }
  #vm: VoraMolstar
  readonly data: Data
  readonly format: SupportedStructureChemicalFormat
  readonly color: Color

  readonly trajectory!: Trajectory
  readonly model!: Model
  readonly structure!: Structure
  readonly chains!: string[]
  readonly protein!: VoraProteinEntity
  readonly nucleic!: VoraNucleicEntity
  readonly ligand!: VoraLigandEntity
  readonly lipid!: VoraLipidEntity
  readonly ion!: VoraIonEntity
  readonly water!: VoraWaterEntity

  readonly selection = {
    state: 'none' as 'none' | 'partial' | 'all',
  }

  readonly changed = new Subject()
  private constructor(
    vm: VoraMolstar,
    data: Data,
    format: SupportedStructureChemicalFormat,
    color: Color,
  ) {
    this.#vm = vm
    this.data = data
    this.format = format
    this.color = color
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

  get dataVisible() {
    return !this.data.cell?.state.isHidden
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

  #snapshotForDataVisiblityToggle:
    | (readonly [ref: string, isHidden: boolean])[]
    | undefined = []
  setDataVisiblity(visible: boolean) {
    const isHidden = !visible

    if (!!this.data.cell?.state.isHidden === isHidden) {
      // IGNORE CALL
      return
    }

    if (isHidden) {
      // become hidden, taking snapshot needed
      this.#snapshotForDataVisiblityToggle = this.#allEntities.flatMap(
        (entity) => {
          if (entity.component) {
            return entity.chains
              .values()
              .flatMap((chain) => chain.residues)
              .flatMap((residue) => residue.reprsentations.values())
              .map((repr) => [repr.ref, !!repr.cell?.state.isHidden] as const)
              .toArray()
          } else {
            return []
          }
        },
      )

      for (const [ref] of this.#snapshotForDataVisiblityToggle)
        this.#vm.plugin.state.data.updateCellState(ref, { isHidden: true })
    } else {
      // become visible, restoring snapshot needed
      if (this.#snapshotForDataVisiblityToggle)
        for (const [ref, isHidden] of this.#snapshotForDataVisiblityToggle)
          this.#vm.plugin.state.data.updateCellState(ref, { isHidden })
    }

    this.#vm.plugin.state.data.updateCellState(this.data!.cell!.transform.ref, {
      isHidden,
    })
    this.#vm.managers.structure.changed.next(null)
  }

  setSubtreeVisibility(visible: boolean) {
    this.#vm.cmd.setSubtreeVisibility(this.structure, visible)
  }

  toggleVisiblity() {
    this.#vm.cmd.toggleVisibility(this.data)
  }

  toggleCollapsed() {
    this.#vm.cmd.toggleCollapsed(this.structure)
  }

  delete() {
    this.#vm.plugin.commands.dispatch(PluginCommands.State.RemoveObject, {
      state: this.#vm.plugin.state.data,
      ref: this.data.ref,
      removeParentGhosts: true,
    })
  }

  async #initializeEntities() {
    const builder = this.#vm.plugin.builders.structure

    const trajectory = await builder.parseTrajectory(this.data, this.format)
    // @ts-expect-error Awaited initialized
    this.trajectory = trajectory

    const model = await builder.createModel(
      trajectory,
      undefined, // currently no params
    )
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

    const structureProperties = await builder.insertStructureProperties(
      structure,
      undefined, // currently no params
    )

    // const quality: RenderingQuality = 'highest'

    const structureCell = StateObjectRef.resolveAndCheck(
      this.#vm.plugin.state.data,
      structure,
    )
    if (structureCell == null) throw new Error('Structure not found')

    const chains = getChainEntries(model)
    // @ts-expect-error Awaited initialized
    this.chains = chains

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

    const reprs = this.#vm.plugin.build()

    this.protein.chains.forEach((c) =>
      c.residues.forEach((r) => r.buildDefaultRepr(reprs)),
    )

    this.nucleic.chains.forEach((c) =>
      c.residues.forEach((r) => r.buildDefaultRepr(reprs)),
    )

    this.ligand.chains.forEach((c) =>
      c.residues.forEach((r) => r.buildDefaultRepr(reprs)),
    )

    this.lipid.chains.forEach((c) =>
      c.residues.forEach((r) => r.buildDefaultRepr(reprs)),
    )
    this.ion.chains.forEach((c) =>
      c.residues.forEach((r) => r.buildDefaultRepr(reprs)),
    )

    this.water.chains.forEach((c) =>
      c.residues.forEach((r) => r.buildDefaultRepr(reprs)),
    )

    await reprs.commit()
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
        case this.data.ref:
          this.#vm.managers.structure.changed.next(null)
          this.changed.next(null)
          break
        case this.trajectory.ref:
        case this.model.ref:
        case this.structure.ref:
          this.changed.next(null)
          break

        default:
          break
      }
    })

    // check this.data removed
    const removed$ = events.cell.removed.subscribe((e) => {
      if (e.ref === this.data.ref) {
        const index = this.#vm.managers.structure.entries.indexOf(this)
        if (index !== -1) {
          this.#vm.managers.structure.entries.splice(index, 1)
          this.#vm.managers.structure.changed.next(null)
        }

        this[Symbol.dispose]()
      }
    })

    // this.#subscriptions.add(created$)
    this.#subscriptions.add(updated$)
    this.#subscriptions.add(removed$)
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
            .flatMap((elementsPerUnit) => {
              const { indices, unit } = elementsPerUnit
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
    this.#subscriptions.forEach((sub) => sub.unsubscribe())
    this.#subscriptions.clear()
    this.changed.complete()
  }
}
