<script setup lang="ts">
import { useList } from '../list/store'
import { IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import { computed } from 'vue'

const vm$ = useVoraMolstar()
const list$ = useList()

const models = computed(() => vm$.entries.flatMap((entry) => entry.models))

function handleMoveIncludeToTop() {
  // TODO
}
function handleMoveIncludeUp() {
  // TODO
}
function handleMoveIncludeDown() {
  // TODO
}
function handleMoveIncludeToBottom() {
  // TODO
}
</script>

<template>
  <div class="w-full h-full flex flex-row items-stretch">
    <div class="flex flex-col items-stretch mt-[34px]">
      <IconButton
        class="bg-gray-300 py-1 rounded-none! text-black!"
        preset="toolbar"
        category="mdi"
        name="arrow-collapse-up"
        title="Move In Top"
        @click="handleMoveIncludeToTop"
      />
      <IconButton
        class="bg-gray-300 py-1 rounded-none! text-black!"
        preset="toolbar"
        category="mdi"
        name="arrow-up"
        title="Move In Top"
        @click="handleMoveIncludeUp"
      />
      <IconButton
        class="bg-gray-300 py-1 rounded-none! text-black!"
        preset="toolbar"
        category="mdi"
        name="arrow-down"
        title="Move In "
        @click="handleMoveIncludeDown"
      />
      <IconButton
        class="bg-gray-300 py-1 rounded-none! text-black!"
        preset="toolbar"
        category="mdi"
        name="arrow-collapse-down"
        title="Move In Top"
        @click="handleMoveIncludeToBottom"
      />
    </div>
    <table class="table-fixed max-w-full border-collapse text-xs">
      <thead class="sticky z-10 top-0 bg-gray-600 text-white font-normal">
        <tr class="divide-x divide-white/20">
          <!-- CATEGORY: LIST START -->
          <th class="w-10 py-1 font-normal">Row</th>
          <th class="w-8 py-1 font-normal">In</th>
          <!-- overflow-auto must be follewed with resize -->
          <th class="resize-x overflow-auto py-1 font-normal">Title</th>
          <th class="w-16 py-1 font-normal">Stars</th>
          <!-- CATEGORY: LIST END -->

          <!-- CATEGORY: DOCKING START -->
          <th
            class="w-16 py-1 font-normal bg-gray-500"
            title="Docking Cluster"
          >
            Cluster
          </th>
          <th
            class="w-16 py-1 font-normal bg-gray-500"
            title="Docking Rank"
          >
            Rank
          </th>
          <th
            class="w-16 py-1 font-normal bg-gray-500"
            title="Docking Score"
          >
            Score
          </th>
          <th
            class="w-16 py-1 font-normal bg-gray-500"
            title="Docking Protein"
          >
            Protein
          </th>
          <th
            class="w-16 py-1 font-normal bg-gray-500"
            title="Docking Program"
          >
            Program
          </th>
          <!-- CATEGORY: DOCKING END -->
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="model in models"
          :key="model.model.ref"
        >
          <td class="min-w-0 overflow-auto">TODO</td>
          <td class="overflow-auto">{{ model.modelVisible }}</td>
          <td class="overflow-clip">
            <span class="inline-block w-0 overflow-visible truncate">
              {{ model.label }}
            </span>
          </td>
          <td class="min-w-0 overflow-auto">4</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
/* .detail-table :is(thead, tbody, tr, th, td) {
  resize: horizontal;
} */
</style>
