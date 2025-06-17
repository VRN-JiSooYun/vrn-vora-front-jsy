<script setup lang="ts">
import { defineSlots, type VNode } from 'vue'

const slots = defineSlots<{
  default?(): VNode[]
}>()
const children = slots.default?.() ?? []

function needDivider(index: number): boolean {
  return index !== children.length - 1
}
function overrideRounded(index: number) {
  const classes = []

  if (index !== children.length - 1) classes.push('rounded-r-none')

  if (index !== 0) classes.push('rounded-l-none')

  return classes.join(' ')
}
</script>

<template>
  <div class="flex flex-row items-center relative">
    <template
      v-for="(child, index) in children"
      :key="index"
    >
      <component
        :is="child"
        :class="overrideRounded(index)"
      />

      <div
        v-if="needDivider(index)"
        class="w-0 relative -left-[1px] pointer-events-none"
      >
        <div class="w-[1px] h-[16px] bg-white/40" />
      </div>
    </template>
  </div>
</template>
