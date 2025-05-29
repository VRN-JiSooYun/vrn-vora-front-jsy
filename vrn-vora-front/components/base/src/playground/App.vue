<script setup lang="ts">
import { reactive } from 'vue'
import { DefaultLayoutDetails } from '../types/LayoutDetails'

import RootLayout from '../components/RootLayout.vue'

// replace with actual user configuration store (DataBase)
const layoutDetails = reactive(structuredClone(DefaultLayoutDetails))
</script>

<template>
  <RootLayout v-model="layoutDetails">
    <!-- >>>>ACTIVITY BAR<<<< -->
    <template #activitybar-main> </template>
    <template #activitybar-sub1> </template>
    <template #activitybar-sub2> </template>
    <!-- >>>>ACTIVITY BAR<<<< -->

    <!-- >>>>LEFT PANEL<<<< -->
    <template #leftpanel-menu> </template>
    <template #leftpanel-detail> </template>
    <!-- >>>>LEFT PANEL<<<< -->

    <!-- >>>>EDITOR AREA<<<< -->
    <template #editorarea> </template>
    <!-- >>>>EDITOR AREA<<<< -->

    <!-- >>>>BOTTOM PANEL<<<< -->
    <template #bottompanel> </template>
    <!-- >>>>BOTTOM PANEL<<<< -->

    <!-- >>>>RIGHT PANEL<<<< -->
    <template #rightpanel-detail> </template>
    <template #rightpanel-menu> </template>
    <!-- >>>>RIGHT PANEL<<<< -->

    <!-- >>>>STATUS BAR<<<< -->
    <template #statusbar> </template>
    <!-- >>>>STATUS BAR<<<< -->
  </RootLayout>
</template>

<style scoped></style>
