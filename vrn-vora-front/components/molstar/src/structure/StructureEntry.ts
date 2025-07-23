import { StateObjectRef } from 'molstar/lib/mol-state'
import type {
  SupportedStructureChemicalFormat,
  Data,
  Trajectory,
  Model,
  Structure,
} from '../types'
import type { VoraMolstar } from '../VoraMolstar'
import { getChainEntries } from './chain'
import { VoraProteinEntity } from './entities/protein/VoraProteinEntity'
import { VoraNucleicEntity } from './entities/nucleic/VoraNucleicEntity'
import { VoraLigandEntity } from './entities/ligand/VoraLigandEntity'
import { VoraLipidEntity } from './entities/lipid/VoraLipidEntity'
import { VoraIonEntity } from './entities/ion/VoraIonEntity'
import { VoraWaterEntity } from './entities/water/VoraWaterEntity'

export class VoraStructureEntry {
  static async create(
    vmc: VoraMolstar,
    data: Data,
    format: SupportedStructureChemicalFormat,
  ) {
    const entry = new VoraStructureEntry(vmc, data, format)
    await entry.#initialize()
    return entry
  }
  #vmc: VoraMolstar
  readonly data: Data
  readonly format: SupportedStructureChemicalFormat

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

  private constructor(
    vmc: VoraMolstar,
    data: Data,
    format: SupportedStructureChemicalFormat,
  ) {
    this.#vmc = vmc
    this.data = data
    this.format = format
  }
  async #initialize() {
    const builder = this.#vmc.plugin.builders.structure

    const trajectory = await builder.parseTrajectory(this.data, this.format)

    const model = await builder.createModel(
      trajectory,
      undefined, // currently no params
    )
    const modelProperties = await builder.insertModelProperties(
      model,
      undefined, // currently no params
    )

    const structure = await builder.createStructure(
      modelProperties || model,
      { name: 'model', params: {} },
      // IMPORTANT: use 'model' to all assembly shown
      // mol-plugin-state/transforms/model.ts#L616
    )

    const structureProperties = await builder.insertStructureProperties(
      structure,
      undefined, // currently no params
    )

    // const quality: RenderingQuality = 'highest'

    const structureCell = StateObjectRef.resolveAndCheck(
      this.#vmc.plugin.state.data,
      structure,
    )
    if (structureCell == null) throw new Error('Structure not found')

    const chains = getChainEntries(structureCell)

    const protein = await VoraProteinEntity.create(this.#vmc, structure, chains)
    protein.addDefaultReprs()

    const nucleic = await VoraNucleicEntity.create(this.#vmc, structure, chains)
    nucleic.addDefaultReprs()

    const ligand = await VoraLigandEntity.create(this.#vmc, structure, chains)
    ligand.addDefaultReprs()

    const lipid = await VoraLipidEntity.create(this.#vmc, structure, chains)
    lipid.addDefaultReprs()

    const ion = await VoraIonEntity.create(this.#vmc, structure, chains)
    ion.addDefaultReprs()

    const water = await VoraWaterEntity.create(this.#vmc, structure, chains)
    water.addDefaultReprs()

    //#region Awaited initialized
    // @ts-expect-error Awaited initialized
    this.trajectory = trajectory
    // @ts-expect-error Awaited initialized
    this.model = model
    // @ts-expect-error Awaited initialized
    this.structure = structure
    // @ts-expect-error Awaited initialized
    this.chains = chains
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
    //#endregion
  }
}
