<script setup lang="ts">
import { watchEffect, reactive, computed } from 'vue'
import {
  IconButton,
  PanelBase,
  PanelSection,
} from '@vrn-vora-front/components-base'
import { SequencePanel } from './SequencePanel.vine'

import { usePlugin } from '../stores/plugin'
import { StateTransform } from 'molstar/lib/mol-state'
import StateTreeNode from './StateTreeNode.vue'

const plugin$ = usePlugin()

const state = reactive({
  showActions: true,
})

function refreshState() {
  if (plugin$.plugin == null) return

  const n = plugin$.plugin.state.data.tree.root.ref
  const children = plugin$.plugin.state.data.tree.children.get(n)
  state.showActions = children.size === 0
}

watchEffect((onCleanup) => {
  if (plugin$.plugin == null) return

  const c$ = plugin$.plugin.state.events.cell.created.subscribe((e) => {
    if (e.cell.transform.parent === StateTransform.RootRef) refreshState()
  })
  const r$ = plugin$.plugin.state.events.cell.removed.subscribe((e) => {
    if (e.parent === StateTransform.RootRef) refreshState()
  })

  onCleanup(() => {
    c$.unsubscribe()
    r$.unsubscribe()
  })
})

const rootCell = computed(() => {
  const ref = plugin$.plugin?.state.data.tree.root.ref
  return ref ? plugin$.plugin?.state.data.cells.get(ref) : null
})
</script>

<template>
  <PanelBase title="State Tree">
    <PanelSection
      title="WOW"
      :open="true"
    >
      <SequencePanel />
      <div v-if="plugin$.plugin == null">
        <p class="text-center text-gray-500">Plugin is not initialized.</p>
      </div>
      <div
        v-else-if="state.showActions"
        style="margin: 10px"
      >
        <p>Nothing to see here yet.</p>
        <p>Structures and Volumes can be loaded from the tab.</p>
      </div>
      <StateTreeNode
        v-else
        :plugin="plugin$.plugin"
        :cell="rootCell!"
        :depth="0"
      />
    </PanelSection>
  </PanelBase>
</template>
