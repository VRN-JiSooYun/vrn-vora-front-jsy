<script setup lang="ts">
import { useVoraMolstar } from '../voramolstar/store'
import { IconButton } from '@vrn-vora-front/components-base'

const vm$ = useVoraMolstar()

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
    <table>
      <thead></thead>
      <tbody></tbody>
    </table>
  </div>
</template>
