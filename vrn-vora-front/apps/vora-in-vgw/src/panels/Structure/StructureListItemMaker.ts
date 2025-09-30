import type {
  VoraModel,
  VoraIonChain,
  VoraIonEntity,
  VoraIonResidue,
  VoraLigandChain,
  VoraLigandEntity,
  VoraLigandResidue,
  VoraLipidChain,
  VoraLipidEntity,
  VoraLipidResidue,
  VoraNucleicChain,
  VoraNucleicEntity,
  VoraNucleicResidue,
  VoraProteinChain,
  VoraProteinEntity,
  VoraProteinResidue,
  VoraStructureEntry,
  VoraWaterChain,
  VoraWaterEntity,
  VoraWaterResidue,
} from '@vrn-vora-front/components-molstar'
import type { ElementIndex } from 'molstar/lib/mol-model/structure'
import type { StateObjectSelector } from 'molstar/lib/mol-state'

export type Row = ModelRow | EntityRow | ChainRow | ResidueRow | AtomRow

type RowCommon = {
  id: string
  target?: StateObjectSelector
  entryLast?: true
}
export type ModelRow = {
  type: 'model'
  isCollapsed: boolean
  model: VoraModel
} & RowCommon

export type EntityRow = {
  type: 'entity'
  isCollapsed: boolean
  entity:
    | VoraProteinEntity
    | VoraNucleicEntity
    | VoraLigandEntity
    | VoraLipidEntity
    | VoraIonEntity
    | VoraWaterEntity
} & RowCommon

export type ChainRow = {
  type: 'chain'
  isCollapsed: boolean
  chain:
    | VoraProteinChain
    | VoraNucleicChain
    | VoraLigandChain
    | VoraLipidChain
    | VoraIonChain
    | VoraWaterChain
} & RowCommon

export type ResidueRow = {
  type: 'residue'
  isCollapsed: boolean
  residue:
    | VoraProteinResidue
    | VoraNucleicResidue
    | VoraLigandResidue
    | VoraLipidResidue
    | VoraIonResidue
    | VoraWaterResidue
} & RowCommon

export type AtomRow = {
  type: 'atom'
  residue:
    | VoraProteinResidue
    | VoraNucleicResidue
    | VoraLigandResidue
    | VoraLipidResidue
    | VoraIonResidue
    | VoraWaterResidue
  eIdx: ElementIndex
  label: string
} & RowCommon

export function getRows(entries: VoraStructureEntry[]): Row[] {
  return entries
    .flatMap((entry) => entry.models)
    .map(getRowsFromModel)
    .flatMap((rows, i, arr) => {
      const lastRow = rows.at(-1)
      if (
        lastRow && // cond 1) is last row of the entry
        i < arr.length - 1 && // cond 2) is not the last entry
        arr.slice(i + 1).some((r) => r.length > 0) // cond 3) there is a next entry with rows
      ) {
        lastRow.entryLast = true
      }

      return rows
    })
}

function getRowsFromModel(model: VoraModel): Row[] {
  const modelVisible = model.modelVisible
  if (modelVisible === false) return []

  const modelRow: ModelRow = {
    type: 'model',
    id: model.structure.cell!.transform.ref,
    target: model.structure,
    isCollapsed: !!model.structure.cell?.state.isCollapsed,
    model: model,
  }
  if (modelRow.isCollapsed) {
    return [modelRow]
  } else {
    const rowsFromEntity = [
      ...getRowsFromEntity(model.protein),
      ...getRowsFromEntity(model.nucleic),
      ...getRowsFromEntity(model.ligand),
      ...getRowsFromEntity(model.lipid),
      ...getRowsFromEntity(model.ion),
      ...getRowsFromEntity(model.water),
    ]

    rowsFromEntity.unshift(modelRow)
    return rowsFromEntity
  }
}

function getRowsFromEntity(
  entity:
    | VoraProteinEntity
    | VoraNucleicEntity
    | VoraLigandEntity
    | VoraLipidEntity
    | VoraIonEntity
    | VoraWaterEntity,
): Row[] {
  if (entity.component == null) {
    return []
  }

  const entityRow: EntityRow = {
    type: 'entity',
    id: entity.component.cell!.transform.ref,
    target: entity.component,
    isCollapsed: !!entity.component.cell?.state.isCollapsed,
    entity,
  }

  if (entityRow.isCollapsed) {
    return [entityRow]
  } else {
    const rowsFromChains = entity.chains
      .entries()
      .toArray()
      .sort((a, b) => a[0].localeCompare(b[0]))
      .flatMap(([, chain]) => getRowsFromChain(chain))

    rowsFromChains.unshift(entityRow)
    return rowsFromChains
  }
}

function getRowsFromChain(
  chain:
    | VoraProteinChain
    | VoraNucleicChain
    | VoraLigandChain
    | VoraLipidChain
    | VoraIonChain
    | VoraWaterChain,
): Row[] {
  if (chain.component == null) {
    return []
  }

  const chainRow: ChainRow = {
    type: 'chain',
    id: chain.component.cell!.transform.ref,
    target: chain.component,
    isCollapsed: !!chain.component.cell?.state.isCollapsed,
    chain,
  }

  if (chainRow.isCollapsed) {
    return [chainRow]
  } else {
    const rowsFromResidue = chain.residues.flatMap(getRowsFromResidue)
    rowsFromResidue.unshift(chainRow)
    return rowsFromResidue
  }
}

function getRowsFromResidue(
  residue:
    | VoraProteinResidue
    | VoraNucleicResidue
    | VoraLigandResidue
    | VoraLipidResidue
    | VoraIonResidue
    | VoraWaterResidue,
): Row[] {
  if (residue.component == null) {
    return []
  }

  const residueRow: ResidueRow = {
    type: 'residue',
    id: residue.component.cell!.transform.ref,
    target: residue.component,
    isCollapsed: !!residue.component.cell?.state.isCollapsed,
    residue,
  }

  if (residueRow.isCollapsed) {
    return [residueRow]
  } else {
    const atomRows = residue.residue.elements.map(
      (e) =>
        ({
          type: 'atom',
          id: residue.component.cell!.transform.ref + '-' + e.index,
          atom: e,
          residue,
          eIdx: e.index,
          label: e.labelAtomId,
        }) as AtomRow,
    ) as Row[]

    atomRows.unshift(residueRow)
    return atomRows
  }
}
