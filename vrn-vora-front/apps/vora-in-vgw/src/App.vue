<script setup lang="ts">
import { onMounted, ref } from 'vue'
// import { RouterView } from 'vue-router'

import {
  RootLayout,
  DefaultLayoutDetails,
} from '@vrn-vora-front/components-base'
// import { HelloWorld as HelloWorldMolstar } from '@vrn-vora-front/components-molstar'

const layoutDetails = ref(structuredClone(DefaultLayoutDetails))

onMounted(function set_double_checking_on_leaving_window() {
  // This is to prevent accidental loss of unsaved changes when the user tries to leave the page.
  // Like vscode.dev, music.youtube.com.
  //
  // [MDN > Window: beforeunload event](https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeunload_event)
  // Note: This event is not supported in all browsers, and the behavior may vary.

  // ONLY for production environment.
  // In development, we don't want to show this dialog as it can be annoying.
  if (import.meta.env.PROD) {
    window.addEventListener('beforeunload', function (event) {
      /**
       * But note that the message shown to the user is not guaranteed to be the same as the one you set.
       */
      const message = 'Changes you made may not be saved.'

      // Trigger dialog (Case 1: preventDefault()) - Standard way, But not working.
      event.preventDefault()
      // Trigger dialog (Case 2: Setting returnValue) - Depracated, But still works in most browsers.
      event.returnValue = message
      // Trigger dialog (Case 3: Returning a string) - Deprecated, But still works in most browsers.
      return message
    })
  }
})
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
