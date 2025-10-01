import type {
  VoraModel,
  VoraStructureEntry,
} from '@vrn-vora-front/components-molstar'

export type Row = MultiModelEntryRow | ModelRow | SingleModelEntryRow

type MultiModelEntryRow = {
  type: 'entry-multimodel'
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
  id: string
  /** 1-based index */
  rowNum: number
  include: 'pinned' | true | false
  title: string
  stars: 0 | 1 | 2 | 3

  entry: VoraStructureEntry
  model: VoraModel
}

type ListContext = {
  pinneds: Set<string>
}

export function getRows(
  entries: VoraStructureEntry[],
  listContext: ListContext,
): Row[] {
  const rows = entries.flatMap((entry) => getRowsFromEntry(entry, listContext))

  let rowNum = 1
  for (const r of rows)
    if (r.type === 'model' || r.type === 'entry-singlemodel')
      r.rowNum = rowNum++

  return rows
}

function getRowsFromEntry(
  entry: VoraStructureEntry,
  listContext: ListContext,
): Row[] {
  return entry.models.length > 1
    ? getRowsFromMultiModelEntry(entry, listContext)
    : [getRowFromSingleModelEntry(entry, listContext)]
}

function getRowFromSingleModelEntry(
  entry: VoraStructureEntry,
  listContext: ListContext,
): SingleModelEntryRow {
  const model = entry.firstModel

  return {
    type: 'entry-singlemodel',
    id: entry.data.ref,
    rowNum: -1,
    include:
      model.modelVisible && listContext.pinneds.has(model.model.ref)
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
  listContext: ListContext,
): (MultiModelEntryRow | ModelRow)[] {
  const modelRows: ModelRow[] = entry.models.map((model) => {
    return {
      type: 'model',
      id: model.model.ref,
      rowNum: -1,
      include:
        entry.dataVisible && listContext.pinneds.has(model.model.ref)
          ? 'pinned'
          : entry.dataVisible,
      title: model.model.obj?.label ?? '--ERROR--',
      stars: model.metadata.stars,

      model,
    }
  })

  const entryRow: MultiModelEntryRow = {
    type: 'entry-multimodel',
    id: entry.data.ref,
    rowNum: null,
    include: modelRows.reduce(
      (acc, cur) =>
        acc + (cur.include === true || cur.include === 'pinned' ? 1 : 0),
      0,
    ),
    title: entry.data.obj?.label ?? '--ERROR--',
    isCollapsed: entry.data.cell?.state.isCollapsed ?? false,

    entry,
  }

  return [entryRow, ...modelRows]
}
