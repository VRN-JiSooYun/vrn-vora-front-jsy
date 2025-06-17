<!-- eslint-disable vue/no-v-html -->
<script setup lang="ts">
import { computed } from 'vue'
import { icons as codicons } from '../assets/icons/Codicons'

const props = defineProps<{
  collection: 'codicons'
  name: string
}>()

const icon = computed(() => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const name = props.name as any

  switch (true) {
    case props.collection === 'codicons':
      return codicons.get(name)

    default:
      throw new Error(`Icon collection "${props.collection}" is not supported.`)
  }
})
</script>

<template>
  <span v-html="icon" />
</template>
