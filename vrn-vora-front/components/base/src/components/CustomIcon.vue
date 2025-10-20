<script setup lang="ts">
import { computed } from 'vue'
import { VoraCustom } from '../assets/icons'

const props = defineProps<{
  name: Exclude<keyof typeof VoraCustom, 'initialize'>
}>()

VoraCustom.initialize()
const icon = computed(() => VoraCustom[props.name])
</script>

<template>
  <img
    :src="icon"
    class="shrink-0"
  />
</template>
