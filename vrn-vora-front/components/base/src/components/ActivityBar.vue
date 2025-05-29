<script setup lang="ts">
import { inject, type Ref } from 'vue'
import type { LayoutDetails } from '../types/LayoutDetails'

const layoutDetails = inject<Ref<LayoutDetails>>('layoutDetail')!
</script>

<template>
  <header class="flex flex-col w-full">
    <div class="h-8 bg-red-500">
      <slot name="main"></slot>
    </div>
    <div
      v-show="layoutDetails.activityBar.sub1.visible"
      class="h-6 bg-blue-200"
    >
      <slot name="sub1"></slot>
    </div>
    <div
      v-show="layoutDetails.activityBar.sub2.visible"
      class="h-6 bg-indigo-500"
    >
      <slot name="sub2"></slot>
    </div>
  </header>
</template>
