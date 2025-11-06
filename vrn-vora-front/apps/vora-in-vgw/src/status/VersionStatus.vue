<script setup lang="ts">
import { ref } from 'vue'
import { formatISO } from 'date-fns'

const isDev = import.meta.env.DEV
const appVersion = __APP_VERSION__
  ? 'v' + __APP_VERSION__ + (isDev ? '-dev' : '')
  : 'unknown'
const buildDate = __APP_BUILD_DATE__
  ? formatISO(new Date(__APP_BUILD_DATE__))
  : 'unknown'

const isVersionOrBuildDate = ref<'version' | 'buildDate'>('version')
</script>

<template>
  <div
    class="pl-2 pr-1.5 h-full grid place-content-center google-sans-code text-xs text-white cursor-pointer"
    :class="{
      'bg-black/40': isVersionOrBuildDate === 'buildDate',
    }"
    :title="`${appVersion} | Build Date: ${buildDate}`"
    @click="
      isVersionOrBuildDate =
        isVersionOrBuildDate === 'version' ? 'buildDate' : 'version'
    "
  >
    <span>
      <template v-if="isVersionOrBuildDate === 'version'">
        {{ appVersion }}
      </template>

      <template v-else> Build Date: {{ buildDate }} </template>
    </span>
  </div>
</template>
