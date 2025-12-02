<!-- eslint-disable  -->
<script setup lang="ts">
import { inject, useTemplateRef, type Ref } from 'vue'
import type { Layout } from '../../types/layout'
import ToolBar from './ToolBar.vue'
import FavoriteBar from './FavoriteBar.vue'
import MainBar from './MainBar.vue'
import BannerBar from './BannerBar.vue'
import { useEventListener } from '@vueuse/core'

defineEmits<{
  openCommandCenter: []
  contextmenuLogo: [event: PointerEvent]
}>()

const state = inject<Ref<Layout>>('layoutDetail')!

const containerRef = useTemplateRef('container')

useEventListener(containerRef, 'contextmenu', (event) => {
  // Prevent right-click context menu in the activity bar.
  // This is to prevent accidental opening of the context menu.
})
</script>

<template>
  <header
    ref="container"
    class="flex flex-col w-full"
  >
    <BannerBar
      v-show="state.activityBar.banner.visible"
      @close="state.activityBar.banner.visible = false"
    >
      <slot name="banner" />
    </BannerBar>
    <MainBar
      :state="state"
      @open-command-center="$emit('openCommandCenter')"
      @contextmenu-logo="$emit('contextmenuLogo', $event)"
    />
    <ToolBar v-show="state.activityBar.tool.visible">
      <slot name="toolbar" />
    </ToolBar>
    <FavoriteBar v-show="state.activityBar.favorite.visible">
      <slot name="favorite">
        <span class="text-sm text-white">No favorite items yet. </span>
      </slot>
    </FavoriteBar>
  </header>
</template>
