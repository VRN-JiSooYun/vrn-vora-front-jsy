import type { PluginContext } from 'molstar/lib/mol-plugin/context'
import { StateTransform, type StateObjectCell } from 'molstar/lib/mol-state'

type Node = {
  me: StateObjectCell
  children: Node[]
}

function getTree(plugin: PluginContext): Node {
  const rootCellRef = plugin.state.data.tree.root.ref
  const rootCell = plugin.state.data.cells.get(rootCellRef)!

  return getNode(rootCell)
}

function getNode(cell: StateObjectCell): Node {
  return {
    me: cell,
    children: getChildrenCell(cell).map(getNode),
  }
}

function getChildrenCell(cell: StateObjectCell): StateObjectCell[] {
  return cell
    .parent!.tree.children.get(cell.transform.ref)
    .map((ref) => cell.parent!.cells.get(ref)!)
    .toArray()
}

function logNode(node: Node) {
  const info = infoNode(node)
  console.debug(info)
}

function hasDecorator(cell: StateObjectCell): boolean {
  const children = cell.parent!.tree.children.get(cell.transform.ref)
  if (children.size !== 1) return false
  const child = children.first()
  return (
    !!child &&
    !!cell.parent?.tree.transforms.get(child).transformer.definition.isDecorator
  )
}

function infoNode(node: Node, depth = 0): string {
  const { me, children } = node

  // const isRoot = me.transform.ref === StateTransform.RootRef
  const hD = hasDecorator(me)

  const showLabel =
    me.transform.ref !== StateTransform.RootRef &&
    (me.status !== 'ok' || (!me.state.isGhost && !hD))

  if (me.obj?.label === 'Model' && me.obj.type.name === 'Structure' && !hD) {
    // Special case for 'Model' Structure to show label
    console.debug('where is assem', me)
  }

  const line =
    ' '.repeat(depth * 2) +
    `${me.obj?.label} ${showLabel ? '[V]' : ''} - ${me.obj?.description ?? ''} / ` +
    `[TN|${me.obj?.type.name}] [TTC|${me.obj?.type.typeClass}] [CN|${me.obj?.constructor.name}] ` +
    // `[S|${me.status}] ` +
    `[${me.state.isGhost ? 'G' : '_'}${me.state.isHidden ? 'H' : '_'}${me.state.isLocked ? 'L' : '_'}]` +
    (showLabel
      ? ''
      : `[IVSB - ${hD ? 'hasDecorator ' : ''}${me.state.isGhost ? 'isGhost ' : ''}] `) +
    ``
  const lines = children.map((child) => infoNode(child, depth + 1))

  return [line, ...lines].join('\n')
}

export { getTree, logNode }
