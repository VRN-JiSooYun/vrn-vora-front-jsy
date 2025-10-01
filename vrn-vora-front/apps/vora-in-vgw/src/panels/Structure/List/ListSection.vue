<script setup lang="ts">
import { computed, reactive } from 'vue'
import { PanelSection } from '@vrn-vora-front/components-base'
import { getRows } from './ListRowMaker'
import type {
  VoraMolstar,
  VoraStructureEntry,
} from '@vrn-vora-front/components-molstar'

const props = defineProps<{
  vm: VoraMolstar
  entries: VoraStructureEntry[]
}>()

const listContext = reactive({
  pinneds: new Set<string>(),
})

const rows = computed(() => getRows(props.entries, listContext))
</script>

<template>
  <PanelSection title="list">
    <table>
      <thead>
        <tr>
          <th>Row</th>
          <th>In</th>
          <th>Title</th>
          <th>Stars</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="row in rows"
          :key="row.id"
        >
          <td>{{ row.rowNum }}</td>
          <td>{{ row.include }}</td>
          <td>{{ row.title }}</td>
          <td>
            <template v-if="row.type !== 'entry-multimodel'">
              {{ row.stars }}
            </template>
          </td>
        </tr>
      </tbody>
    </table>
  </PanelSection>
</template>
