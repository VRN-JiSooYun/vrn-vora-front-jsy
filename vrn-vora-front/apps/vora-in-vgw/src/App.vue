<script setup lang="ts">
import { reactive } from 'vue'
// import { RouterView } from 'vue-router'

import {
  RootLayout,
  DefaultLayoutDetails,
} from '@vrn-vora-front/components-base'
// import { HelloWorld as HelloWorldMolstar } from '@vrn-vora-front/components-molstar'

const layoutDetails = reactive(structuredClone(DefaultLayoutDetails))
</script>

<template>
  <!-- <RouterView /> -->
  <RootLayout v-model="layoutDetails">
    <!-- >>>>ACTIVITY BAR<<<< -->
    <template #activitybar-main> a main </template>
    <template #activitybar-sub1> a sub1 </template>
    <template #activitybar-sub2> a sub2 </template>
    <!-- >>>>ACTIVITY BAR<<<< -->

    <!-- >>>>LEFT PANEL<<<< -->
    <template #leftpanel-menu> l menu </template>
    <template #leftpanel-detail> l detail </template>
    <!-- >>>>LEFT PANEL<<<< -->

    <!-- >>>>EDITOR AREA<<<< -->
    <template #editorarea>
      e area
      <!-- <HelloWorldMolstar msg="Vite + Vue" /> -->
    </template>
    <!-- >>>>EDITOR AREA<<<< -->

    <!-- >>>>BOTTOM PANEL<<<< -->
    <template #bottompanel> b panel </template>
    <!-- >>>>BOTTOM PANEL<<<< -->

    <!-- >>>>RIGHT PANEL<<<< -->
    <template #rightpanel-detail> r detail </template>
    <template #rightpanel-menu> r menu </template>
    <!-- >>>>RIGHT PANEL<<<< -->

    <!-- >>>>STATUS BAR<<<< -->
    <template #statusbar> s bar </template>
    <!-- >>>>STATUS BAR<<<< -->
  </RootLayout>
</template>

<style scoped></style>
