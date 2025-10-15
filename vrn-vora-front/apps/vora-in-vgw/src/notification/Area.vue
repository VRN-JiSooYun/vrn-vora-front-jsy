<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { computed } from 'vue'
import { useLayoutStore } from '../layout/store'
import { useNotificationStore } from './store'
import { IconButton } from '@vrn-vora-front/components-base'

const layout$ = useLayoutStore()
const noti$ = useNotificationStore()
/**
 * This style value depends on magic hard-coded values
 */
const topMargin = computed(() => {
  const bannerH = layout$.layout.activityBar.banner.visible ? 24 : 0
  const firstH = 35
  const secondH = 30
  const favoriteH = layout$.layout.activityBar.favorite.visible ? 27.5 : 0
  return bannerH + firstH + secondH + favoriteH + 10
})

const TextColor = {
  progress: '!text-gray-800',
  info: '!text-blue-800',
  warning: '!text-yellow-800',
  error: '!text-red-800',
  success: '!text-green-800',
} as const
</script>

<template>
  <TransitionGroup
    name="list"
    tag="div"
    class="pointer-events-none select-none fixed w-dvw h-dvh top-0 left-0 flex flex-col items-center justify-start gap-3"
    :style="{ marginTop: `${topMargin}px` }"
  >
    <div
      v-for="n of noti$.notifications"
      :key="n.id"
      class="pointer-events-auto shadow-md rounded-md border w-[350px] relative text-sm overflow-clip"
      :class="{
        'bg-gray-50 border-gray-300': n.type === 'progress',
        'bg-blue-50  border-blue-300': n.type === 'info',
        'bg-yellow-50 border-yellow-300': n.type === 'warning',
        'bg-red-50 border-red-300': n.type === 'error',
        'bg-green-50 border-green-300': n.type === 'success',
        'cursor-pointer': !!n.action,
        [TextColor[n.type]]: true,
      }"
      @click="n.action?.()"
    >
      <IconButton
        preset="default"
        category="codicon"
        name="close"
        class="pointer-events-auto absolute top-2 right-1 p-1 opacity-70 hover:opacity-100"
        :class="TextColor[n.type]"
        @click.stop="noti$.remove(n.id)"
      />
      <div class="px-4 py-2">
        <h6 class="font-semibold">
          {{ n.title }}
        </h6>
        <p
          v-if="n.detail"
          class="mt-1"
        >
          {{ n.detail }}
        </p>
      </div>

      <div
        v-if="n.type === 'progress'"
        class="h-[5px] bg-gray-500 animate-pulse"
      />
      <div
        v-else
        class="h-[3px]"
        :class="[
          n.type === 'info' ? 'bg-blue-300' : '',
          n.type === 'warning' ? 'bg-yellow-300' : '',
          n.type === 'error' ? 'bg-red-300' : '',
          n.type === 'success' ? 'bg-green-300' : '',
        ]"
        :style="{
          width: `${
            ((n.timestamp.getTime() + n.duration - Date.now()) / n.duration) *
            100
          }%`,
        }"
      />
    </div>
  </TransitionGroup>
</template>

<style scoped>
.list-move,
/* apply transition to moving elements */
.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(-30px);
}

/* ensure leaving items are taken out of layout flow so that moving
   animations can be calculated correctly. */
.list-leave-active {
  position: absolute;
}
</style>
