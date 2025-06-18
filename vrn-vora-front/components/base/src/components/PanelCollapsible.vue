<script setup lang="ts">
import { ref } from 'vue'
import IconifyIcon from './IconifyIcon.vue'

defineProps<{
  title: string
}>()

const isCollapsed = ref(false)
</script>

<template>
  <div>
    <div
      class="flex flex-row items-center gap-2 pl-1 py-[1px] focus:outline-1 bg-[#7b7b7bdd] cursor-pointer"
      @click="isCollapsed = !isCollapsed"
    >
      <IconifyIcon
        collection="codicon"
        class="text-white"
        :name="isCollapsed ? 'chevron-right' : 'chevron-down'"
      />
      <span class="uppercase text-sm font-semibold text-white/80">
        {{ $props.title }}
      </span>
    </div>

    <div
      class="h-fit"
      :class="{
        'h-0! overflow-hidden': isCollapsed,
      }"
    >
      <slot />
    </div>
  </div>
</template>
