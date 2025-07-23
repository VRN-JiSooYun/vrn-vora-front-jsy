<script setup lang="ts">
import { watchEffect, reactive, computed } from 'vue'
import {
  IconButton,
  PanelBase,
  PanelSection,
} from '@vrn-vora-front/components-base'
import { SequencePanel } from './SequencePanel.vine'

import { useVoraMolstar } from '../stores/VoraMolstar'
import { StateTransform } from 'molstar/lib/mol-state'
import StateTreeNode from './StateTreeNode.vue'

const vm$ = useVoraMolstar()

const state = reactive({
  showActions: true,
})

function refreshState() {
  const plugin = vm$.vm?.plugin
  if (plugin == null) return

  const n = plugin.state.data.tree.root.ref
  const children = plugin.state.data.tree.children.get(n)
  state.showActions = children.size === 0
}

watchEffect((onCleanup) => {
  const plugin = vm$.vm?.plugin
  if (plugin == null) return

  const c$ = plugin.state.events.cell.created.subscribe((e) => {
    if (e.cell.transform.parent === StateTransform.RootRef) refreshState()
  })
  const r$ = plugin.state.events.cell.removed.subscribe((e) => {
    if (e.parent === StateTransform.RootRef) refreshState()
  })

  onCleanup(() => {
    c$.unsubscribe()
    r$.unsubscribe()
  })
})

const rootCell = computed(() => {
  const plugin = vm$.vm?.plugin
  if (plugin == null) return null

  const ref = plugin.state.data.tree.root.ref
  return ref ? plugin.state.data.cells.get(ref) : null
})
</script>

<template>
  <PanelBase title="State Tree">
    <PanelSection
      title="Raw State"
      :open="true"
    >
      <div v-if="vm$.vm == null">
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
        :plugin="vm$.vm.plugin"
        :cell="rootCell!"
        :depth="0"
      />
    </PanelSection>
  </PanelBase>
</template>
