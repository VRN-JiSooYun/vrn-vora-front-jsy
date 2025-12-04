<!-- eslint-disable vue/no-v-html -->
<script setup lang="ts">
import { computed, type VNode } from 'vue'
import { BI, Codicon, MDI, Fluent, Iconoir } from '../assets/icons'

const props = defineProps<{
  collection: 'codicon' | 'mdi' | 'bi' | 'fluent' | 'iconoir'
  name: string
}>()

const icon = computed(() => {
  const collection = (() => {
    switch (true) {
      case props.collection === 'codicon':
        return Codicon
      case props.collection === 'mdi':
        return MDI
      case props.collection === 'bi':
        return BI
      case props.collection === 'fluent':
        return Fluent
      case props.collection === 'iconoir':
        return Iconoir

      default:
        throw new Error(
          `Icon collection "${props.collection}" is not supported.`,
        )
    }
  })()

  const icon = collection[props.name as keyof typeof collection]

  if (import.meta.env.DEV && !icon)
    throw new Error(
      `Icon "${props.name}" not found in collection "${props.collection}".`,
    )

  return icon as unknown as VNode
})
</script>

<template>
  <component
    :is="icon"
    class="w-[1em] h-[1em] shrink-0"
  />
</template>
