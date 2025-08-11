import type { VoraStructureEntry } from '@vrn-vora-front/components-molstar'
import type { VoraProteinEntity } from '../../../../../components/molstar/dist/structure/entities/protein/VoraProteinEntity'
import type { VoraNucleicEntity } from '../../../../../components/molstar/dist/structure/entities/nucleic/VoraNucleicEntity'
import type { VoraLigandEntity } from '../../../../../components/molstar/dist/structure/entities/ligand/VoraLigandEntity'
import type { VoraLipidEntity } from '../../../../../components/molstar/dist/structure/entities/lipid/VoraLipidEntity'
import type { VoraIonEntity } from '../../../../../components/molstar/dist/structure/entities/ion/VoraIonEntity'
import type { VoraWaterEntity } from '../../../../../components/molstar/dist/structure/entities/water/VoraWaterEntity'
import type { VoraProteinChain } from '../../../../../components/molstar/dist/structure/entities/protein/VoraProteinChain'
import type { VoraNucleicChain } from '../../../../../components/molstar/dist/structure/entities/nucleic/VoraNucleicChain'
import type { VoraLigandChain } from '../../../../../components/molstar/dist/structure/entities/ligand/VoraLigandChain'
import type { VoraLipidChain } from '../../../../../components/molstar/dist/structure/entities/lipid/VoraLipidChain'
import type { VoraIonChain } from '../../../../../components/molstar/dist/structure/entities/ion/VoraIonChain'
import type { VoraWaterChain } from '../../../../../components/molstar/dist/structure/entities/water/VoraWaterChain'
import type { VoraProteinResidue } from '../../../../../components/molstar/dist/structure/entities/protein/VoraProteinResidue'
import type { VoraNucleicResidue } from '../../../../../components/molstar/dist/structure/entities/nucleic/VoraNucleicResidue'
import type { VoraLigandResidue } from '../../../../../components/molstar/dist/structure/entities/ligand/VoraLigandResidue'
import type { VoraLipidResidue } from '../../../../../components/molstar/dist/structure/entities/lipid/VoraLipidResidue'
import type { VoraIonResidue } from '../../../../../components/molstar/dist/structure/entities/ion/VoraIonResidue'
import type { VoraWaterResidue } from '../../../../../components/molstar/dist/structure/entities/water/VoraWaterResidue'

export type Row = EntryRow | EntityRow | ChainRow | ResidueRow | AtomRow

type RowCommon = {
  id: string
  isCollapsed: boolean
  isVisible: boolean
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
  const entryRow: EntryRow = {
    type: 'entry',
    id: entry.structure.cell!.transform.ref,
    isCollapsed: !!entry.structure.cell?.state.isCollapsed,
    isVisible: !entry.structure.cell?.state.isHidden,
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
    isVisible: !entity.component.cell?.state.isHidden,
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
    isVisible: !chain.component.cell?.state.isHidden,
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
    isVisible: !residue.component.cell?.state.isHidden,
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
