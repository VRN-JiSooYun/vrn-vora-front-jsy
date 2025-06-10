<script setup lang="ts">
import { reactive } from 'vue'

import { RootLayout, DefaultLayoutState } from '../index'

// replace with actual user configuration store (DataBase)
const layoutDetails = reactive(structuredClone(DefaultLayoutState))
</script>

<template>
  <RootLayout v-model="layoutDetails">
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
