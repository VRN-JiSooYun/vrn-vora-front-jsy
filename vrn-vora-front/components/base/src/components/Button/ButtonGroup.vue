<script setup lang="ts">
import { computed, type VNode } from 'vue'

const slots = defineSlots<{
  default?(): VNode[]
}>()

const children = computed(() =>
  (slots.default?.() ?? []).filter((child) => typeof child.type !== 'symbol'),
)
const lastIndex = computed(() => children.value.length - 1)

function needDivider(index: number): boolean {
  return index !== lastIndex.value
}
function overrideRounded(index: number) {
  const classes = []
  if (index !== lastIndex.value) classes.push('rounded-r-none')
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
