<script setup lang="ts">
import { computed } from 'vue'
import { useLayoutStore } from '../stores/layout'
import { useNotificationStore } from '../stores/notification'
import { IconButton } from '@vrn-vora-front/components-base'
import { useAutoAnimate } from '@formkit/auto-animate/vue'

const layout$ = useLayoutStore()
const noti$ = useNotificationStore()

const [parent] = useAutoAnimate({
  duration: 200,
  // https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function#cubic-bezier-easing-function
  easing: 'ease-in',
})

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
  info: '!text-blue-800',
  warning: '!text-yellow-800',
  error: '!text-red-800',
  success: '!text-green-800',
} as const
</script>

<template>
  <div
    ref="parent"
    class="pointer-events-none select-none fixed w-dvw h-dvh top-0 left-0 z-[2000] flex flex-col items-center justify-start gap-2"
    :style="{ marginTop: `${topMargin}px` }"
  >
    <div
      v-for="n of noti$.notifications"
      :key="n.id"
      class="pointer-events-auto shadow-md rounded-md border w-[300px] relative text-sm"
      :class="{
        'bg-blue-50  border-blue-300 ': n.type === 'info',
        'bg-yellow-50 border-yellow-300 ': n.type === 'warning',
        'bg-red-50 border-red-300 ': n.type === 'error',
        'bg-green-50 border-green-300 ': n.type === 'success',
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
      ></div>
    </div>
  </div>
</template>
