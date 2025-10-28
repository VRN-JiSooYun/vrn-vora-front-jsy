<script setup lang="ts">
import { computed } from 'vue'
import { VoraCustom } from '../assets/icons'

const props = defineProps<{
  name: keyof typeof VoraCustom
}>()

const icon = computed(() => VoraCustom[props.name] as string)
</script>

<template>
  <img
    :src="icon"
    class="shrink-0"
  />
</template>
