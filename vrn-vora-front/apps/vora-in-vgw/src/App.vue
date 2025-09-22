<script setup lang="ts">
// import { RouterView } from 'vue-router'
import Index from './Index.vue'
import { useRCSBEntryIdsQuery } from './queries/rcsbEntryIds'
import { useDockingRunning } from './queries/docking'

useRCSBEntryIdsQuery().refresh()
useDockingRunning().refresh()
</script>

<template>
  <Index />
  <!-- <RouterView /> -->
</template>
