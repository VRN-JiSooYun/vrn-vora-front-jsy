<!-- eslint-disable  -->
<script setup lang="ts">
import { inject, type Ref } from 'vue'
import type { LayoutState } from '../../types/layout'
import ToolBar from './ToolBar.vue'
import FavoriteBar from './FavoriteBar.vue'
import MainBar from './MainBar.vue'
import BannerBar from './BannerBar.vue'

defineEmits<{
  openCommandCenter: []
}>()

const state = inject<Ref<LayoutState>>('layoutDetail')!
</script>

<template>
  <header class="flex flex-col w-full">
    <BannerBar
      v-show="state.activityBar.banner.visible"
      @close="state.activityBar.banner.visible = false"
    >
      <slot name="banner" />
    </BannerBar>
    <MainBar
      :state="state"
      @open-command-center="$emit('openCommandCenter')"
    />
    <ToolBar v-show="state.activityBar.tool.visible">
      <slot name="toolbar" />
    </ToolBar>
    <FavoriteBar v-show="state.activityBar.favorite.visible" />
  </header>
</template>
