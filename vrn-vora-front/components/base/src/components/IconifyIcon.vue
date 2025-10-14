<!-- eslint-disable vue/no-v-html -->
<script setup lang="ts">
import { computed, type VNode } from 'vue'
import { BI, Codicon, MDI } from '../assets/icons'

const props = defineProps<{
  collection: 'codicon' | 'mdi' | 'bi' | 'material-symbols'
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
    style="width: 1em; min-width: 1em; height: 1em; min-height: 1em"
  />
</template>
