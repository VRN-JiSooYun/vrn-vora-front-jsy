<script setup lang="ts">
import type { PluginContext } from 'molstar/lib/mol-plugin/context'
import {
  StateObject,
  StateTransform,
  type State,
  type StateObjectCell,
} from 'molstar/lib/mol-state'
import { computed, onUnmounted, reactive } from 'vue'
import StateTreeNodeLabel from './StateTreeNodeLabel.vue'

const props = defineProps<{
  plugin: PluginContext
  cell: StateObjectCell
  depth: number
}>()

const Static = {
  isNull(cell: StateObjectCell) {
    return (
      !cell ||
      !cell.parent ||
      cell.obj === StateObject.Null ||
      !cell.parent.tree.transforms.has(cell.transform.ref)
    )
  },
  hasDecorator(cell: StateObjectCell) {
    if (cell.parent == null) return false

    const children = cell.parent!.tree.children.get(cell.transform.ref)
    if (children.size !== 1) return false
    const child = children.first()
    return (
      !!child &&
      !!cell.parent?.tree.transforms.get(child).transformer.definition
        .isDecorator
    )
  },
  showLabel(cell: StateObjectCell) {
    return (
      cell.transform.ref !== StateTransform.RootRef &&
      (cell.status !== 'ok' ||
        (!cell.state.isGhost && !Static.hasDecorator(cell)))
    )
  },
}

const thisRef = computed(() => {
  return props.cell.transform.ref
})

function is(e: State.ObjectEvent) {
  return e.ref === thisRef.value && e.state === props.cell.parent
}

const state = reactive({
  isCollapsed: !!props.cell.state.isCollapsed,
  isNull: Static.isNull(props.cell),
  showLabel: Static.showLabel(props.cell),

  children: props.cell.parent!.tree.children.get(thisRef.value).toArray(),
})

function refreshState() {
  state.isNull = Static.isNull(props.cell)
  state.showLabel = Static.showLabel(props.cell)
  state.isCollapsed = !!props.cell.state.isCollapsed

  state.children =
    props.cell.parent?.tree.children.get(thisRef.value).toArray() ?? []
}

const su$ = props.plugin.state.events.cell.stateUpdated.subscribe((e) => {
  if (props.cell === e.cell && is(e) && e.state.cells.has(thisRef.value)) {
    if (
      state.isCollapsed !== !!e.cell.state.isCollapsed ||
      state.isNull !== Static.isNull(e.cell) ||
      state.showLabel !== Static.showLabel(e.cell)
    ) {
      refreshState()
    }
  }
})

const cc$ = props.plugin.state.events.cell.created.subscribe((e) => {
  if (e.cell.transform.parent === thisRef.value) {
    refreshState()
  }
})

const cr$ = props.plugin.state.events.cell.removed.subscribe((e) => {
  if (e.parent === thisRef.value) {
    refreshState()
  }
})

onUnmounted(() => {
  su$.unsubscribe()
  cc$.unsubscribe()
  cr$.unsubscribe()
})
</script>

<template>
  <template v-if="state.isNull">
    <!-- EMPTY -->
  </template>

  <template v-else-if="!state.showLabel">
    <StateTreeNode
      v-for="c in state.children"
      :key="c"
      :plugin="plugin"
      :cell="cell.parent!.cells.get(c!)!"
      :depth="$props.depth"
    />
  </template>

  <template v-else>
    <StateTreeNodeLabel
      :plugin="plugin"
      :cell="cell"
      :depth="$props.depth"
    />
    <StateTreeNode
      v-for="c in state.children"
      :key="c"
      :plugin="plugin"
      :cell="cell.parent!.cells.get(c!)!"
      :depth="$props.depth + 1"
    />
  </template>
</template>
