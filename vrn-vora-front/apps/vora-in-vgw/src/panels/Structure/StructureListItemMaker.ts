import type {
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

export type Row = EntryRow | EntityRow | ChainRow | ResidueRow | AtomRow

type RowCommon = {
  id: string
  isCollapsed: boolean
}

export type EntryRow = {
  type: 'entry'
  id: string
  isCollapsed: boolean
  entry: VoraStructureEntry
} & RowCommon

export type EntityRow = {
  type: 'entity'
  id: string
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
  id: string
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
  id: string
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
  id: string
  label: string
}

export function getRows(entries: VoraStructureEntry[]): Row[] {
  return entries.flatMap(getRowsFromEntry)
}

function getRowsFromEntry(entry: VoraStructureEntry): Row[] {
  const entryVisible = !entry.data.cell?.state.isHidden
  if (entryVisible === false) return []

  const entryRow: EntryRow = {
    type: 'entry',
    id: entry.structure.cell!.transform.ref,
    isCollapsed: !!entry.structure.cell?.state.isCollapsed,
    entry,
  }
  if (entryRow.isCollapsed) {
    return [entryRow]
  } else {
    const rowsFromEntity = [
      ...getRowsFromEntity(entry.protein),
      ...getRowsFromEntity(entry.nucleic),
      ...getRowsFromEntity(entry.ligand),
      ...getRowsFromEntity(entry.lipid),
      ...getRowsFromEntity(entry.ion),
      ...getRowsFromEntity(entry.water),
    ]

    rowsFromEntity.unshift(entryRow)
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
          label: e.labelAtomId,
        }) as AtomRow,
    ) as Row[]

    atomRows.unshift(residueRow)
    return atomRows
  }
}
