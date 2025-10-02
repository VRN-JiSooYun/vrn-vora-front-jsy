<script setup lang="ts">
import { computed, reactive } from 'vue'
import { PanelSection } from '@vrn-vora-front/components-base'
import type { VoraStructureEntry } from '@vrn-vora-front/components-molstar'
import { getRows } from './ListRowMaker'
import ListSectionRow from './ListSectionRow.vue'

const props = defineProps<{
  entries: VoraStructureEntry[]
}>()

const listContext = reactive({
  pinneds: new Set<string>(),
})

const rows = computed(() => getRows(props.entries, listContext))
</script>

<template>
  <PanelSection title="list">
    <table class="table-fixed w-full border-collapse text-xs">
      <thead class="sticky bg-black/45 text-white font-normal">
        <tr class="divide-x">
          <th class="w-10 py-1 font-normal">Row</th>
          <th class="w-8 py-1 font-normal">In</th>
          <th class="py-1 font-normal">Title</th>
          <th class="w-16 py-1 font-normal">Stars</th>
        </tr>
      </thead>

      <tbody>
        <ListSectionRow
          v-for="row in rows"
          :key="row.id"
          :row="row"
        />
      </tbody>
    </table>
  </PanelSection>
</template>
