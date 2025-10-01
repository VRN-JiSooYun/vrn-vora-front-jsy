<script setup lang="ts">
import { computed, reactive } from 'vue'
import {
  IconButton,
  IconifyIcon,
  PanelSection,
} from '@vrn-vora-front/components-base'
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
        <tr
          v-for="row in rows"
          :key="row.id"
          class="divide-x divide-white odd:bg-white/10 even:bg-white/30 hover:bg-white/50"
          draggable="true"
          @dragend="console.log($event)"
        >
          <td class="w-10 text-right pr-1">{{ row.rowNum }}</td>
          <td class="w-8 text-center">{{ row.include }}</td>
          <td class="px-1 py-0.5 flex flex-row gap-1">
            <IconifyIcon
              v-if="row.type === 'entry-multimodel'"
              collection="codicon"
              :name="row.isCollapsed ? 'chevron-right' : 'chevron-down'"
              class="cursor-pointer"
            />
            <span class="w-full inline-block truncate">
              {{ row.title }}
            </span>
          </td>
          <td class="w-16 text-center">
            <div
              v-if="row.type !== 'entry-multimodel'"
              class="flex flex-row justify-center gap-1"
            >
              <IconifyIcon
                v-for="n in 3"
                :key="n"
                collection="codicon"
                :name="row.stars >= n ? 'star-full' : 'star-empty'"
                class="text-yellow-600 hover:text-amber-900"
              />
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </PanelSection>
</template>
