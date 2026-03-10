import type {
  VoraModel,
  VoraStructureEntry,
} from '@vrn-vora-front/components-molstar'

export type Row = MultiModelEntryRow | ModelRow | SingleModelEntryRow

type MultiModelEntryRow = {
  type: 'entry-multimodel'
  /**
   * data.ref
   */
  id: string
  rowNum: null
  /**
   * Nature Number
   *
   * - 0: None of the models are included (displayed as blank)
   * - n: n models are included
   */
  include: 0 | number
  title: string

  isCollapsed: boolean

  entry: VoraStructureEntry
}

type ModelRow = {
  type: 'model'
  /**
   * model.ref
   */
  id: string
  /** 1-based index */
  rowNum: number
  include: 'pinned' | true | false
  title: string
  stars: 0 | 1 | 2 | 3

  model: VoraModel
}

type SingleModelEntryRow = {
  type: 'entry-singlemodel'
  /**
   * model.ref
   */
  id: string
  /** 1-based index */
  rowNum: number
  include: 'pinned' | true | false
  title: string
  stars: 0 | 1 | 2 | 3

  entry: VoraStructureEntry
  model: VoraModel
}

export function getRows(
  entries: VoraStructureEntry[],
  pinneds: Set<string>,
): Row[] {
  const rows = entries.flatMap((entry) => getRowsFromEntry(entry, pinneds))

  let rowNum = 1
  for (const r of rows)
    if (r.type === 'model' || r.type === 'entry-singlemodel')
      r.rowNum = rowNum++

  return rows
}

function modelHasVisibleContent(model: VoraModel) {
  if (!model.modelVisible) return false

  const entities = [
    model.protein,
    model.nucleic,
    model.ligand,
    model.lipid,
    model.ion,
    model.water,
  ]

  for (const entity of entities) {
    if (entity.component == null) continue
    for (const chain of entity.chains.values()) {
      if (chain.component == null) continue
      if (model.isChainDeleted(chain.chain)) continue

      const hasVisibleResidue = chain.residues.some(
        (residue) => !model.isResidueDeleted(residue.residue),
      )
      if (hasVisibleResidue) return true
    }
  }

  return false
}

function getRowsFromEntry(
  entry: VoraStructureEntry,
  pinneds: Set<string>,
): Row[] {
  const visibleModels = entry.models.filter((model) => {
    const hasVisibleStructure = (model as VoraModel & {
      hasVisibleStructure?: () => boolean
    }).hasVisibleStructure
    return typeof hasVisibleStructure === 'function'
      ? hasVisibleStructure.call(model)
      : modelHasVisibleContent(model)
  })
  if (visibleModels.length === 0) return []

  return visibleModels.length > 1
    ? getRowsFromMultiModelEntry(entry, visibleModels, pinneds)
    : [getRowFromSingleModelEntry(entry, visibleModels[0]!, pinneds)]
}

function getRowFromSingleModelEntry(
  entry: VoraStructureEntry,
  model: VoraModel,
  pinneds: Set<string>,
): SingleModelEntryRow {
  return {
    type: 'entry-singlemodel',
    id: model.model.ref,
    rowNum: -1,
    include:
      model.modelVisible && pinneds.has(model.model.ref)
        ? 'pinned'
        : model.modelVisible,
    title: entry.data.obj?.label ?? '--ERROR--', // single model entry shows data label
    stars: model.metadata.stars,

    entry,
    model,
  }
}

function getRowsFromMultiModelEntry(
  entry: VoraStructureEntry,
  models: VoraModel[],
  pinneds: Set<string>,
): (MultiModelEntryRow | ModelRow)[] {
  const modelRows: ModelRow[] = entry.data.cell?.state.isCollapsed
    ? []
    : models.map((model) => {
        return {
          type: 'model',
          id: model.model.ref,
          rowNum: -1,
          include:
            model.modelVisible && pinneds.has(model.model.ref)
              ? 'pinned'
              : model.modelVisible,
          title: model.model.obj?.label ?? '--ERROR--',
          stars: model.metadata.stars,

          model,
        }
      })

  const entryRow: MultiModelEntryRow = {
    type: 'entry-multimodel',
    id: entry.data.ref,
    rowNum: null,
    include: models.filter((m) => m.modelVisible).length,
    title: entry.data.obj?.label ?? '--ERROR--',
    isCollapsed: entry.data.cell?.state.isCollapsed ?? false,

    entry,
  }

  return [entryRow, ...modelRows]
}
