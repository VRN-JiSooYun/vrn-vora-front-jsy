<script setup lang="ts">
import type { PluginContext } from 'molstar/lib/mol-plugin/context'
import { PluginCommands } from 'molstar/lib/mol-plugin/commands'
import type { State, StateAction, StateObjectCell } from 'molstar/lib/mol-state'
import { computed, onUnmounted, reactive, watchEffect } from 'vue'

const props = defineProps<{
  plugin: PluginContext
  cell: StateObjectCell
  depth: number
}>()

const thisRef = computed(() => {
  return props.cell.transform.ref
})

function is(e: State.ObjectEvent) {
  return e.ref === thisRef.value && e.state === props.cell.parent
}

const state = reactive({
  isCurrent: props.cell.parent!.current === thisRef.value,
  isCollapsed: !!props.cell.state.isCollapsed,
  action: void 0 as string | undefined,
  currentAction: void 0 as StateAction | undefined,

  label: props.cell.obj?.label ?? 'label empty',
  description: props.cell.obj?.description ?? '',
})

function _setCurrent(isCurrent: boolean, isCollapsed: boolean) {
  if (isCurrent) {
    state.isCurrent = isCurrent
    state.action = 'options'
    state.currentAction = void 0
    state.isCollapsed = isCollapsed
  } else {
    state.isCurrent = isCurrent
    state.action = void 0
    state.currentAction = void 0
    state.isCollapsed = isCollapsed
  }
}

function refreshState() {
  const isCurrent = props.cell.parent!.current === props.cell.transform.ref
  const isCollapsed = !!props.cell.state.isCollapsed

  state.isCurrent = isCurrent
  state.isCollapsed = isCollapsed
  state.action = void 0
  state.currentAction = void 0

  state.label = props.cell.obj?.label ?? 'labe1l empty'
  state.description = props.cell.obj?.description ?? 'description empty'
}

const su$ = props.plugin.state.events.cell.stateUpdated.subscribe((e) => {
  if (is(e)) {
    refreshState()
  }
})

const co$ = props.cell.parent!.behaviors.currentObject.subscribe((e) => {
  if (is(e)) {
    if (state.isCurrent && e.state.transforms.has(thisRef.value)) {
      _setCurrent(
        props.cell.parent!.current === thisRef.value,
        state.isCollapsed,
      )
    }
    return
  }

  if (e.state.transforms.has(thisRef.value)) {
    _setCurrent(
      props.cell.parent!.current === thisRef.value,
      !!props.cell.state.isCollapsed,
    )
  }
})

onUnmounted(() => {
  su$.unsubscribe()
  co$.unsubscribe()
})
</script>

<template>
  <div
    @click.left="
      PluginCommands.State.RemoveObject(props.plugin, {
        state: props.cell.parent!,
        ref: thisRef,
        removeParentGhosts: true,
      })
    "
    @click.right="
      PluginCommands.State.ToggleVisibility(props.plugin, {
        state: props.cell.parent!,
        ref: thisRef,
      })
    "
  >
    <!-- expand DONT-->
    <!-- label -->
    <span
      style="font-weight: bold"
      :style="{ marginLeft: `${props.depth * 8}px` }"
    >
      {{ state.label }}
    </span>
    -
    <span>
      {{ state.description }}
    </span>
    <!-- remove DONT-->
    <!-- visibility DONT-->
  </div>
</template>
