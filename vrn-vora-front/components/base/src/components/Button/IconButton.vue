<script setup lang="ts">
import IconifyIcon from '../IconifyIcon.vue'

defineProps<{
  preset: 'default' | 'toolbar' | 'panel'
  category: 'codicon' | 'mdi' | 'bi'
  name: string
  disabled?: boolean
  title?: string
}>()

defineEmits<{
  click: []
}>()
</script>

<template>
  <button
    type="button"
    :disabled="$props.disabled"
    :title="$props.title"
    class="flex items-center justify-center not-disabled:hover:cursor-pointer not-disabled:hover:active:outline-offset-2 not-disabled:hover:active:outline-1"
    :class="{
      // PANEL PRESET
      'text-3xl text-white/40 hover:text-white/80 hover:active:text-white rounded-xs':
        $props.preset === 'panel',

      // TOOLBAR PRESET
      'h-[24px] w-[26px] rounded-xs': $props.preset === 'toolbar',
      'bg-black/20 hover:bg-black/40 hover:active:bg-black/60 text-white':
        $props.preset === 'toolbar' && !$props.disabled,
      'bg-black/10 text-white/50':
        $props.preset === 'toolbar' && $props.disabled,
      // DEFAULT PRESET
      'h-[22px] w-[22px] rounded-md': $props.preset === 'default',
      'hover:bg-black/10 hover:active:bg-black/30 text-white':
        $props.preset === 'default' && !$props.disabled,
      'text-white/30': $props.preset === 'default' && $props.disabled,
    }"
    @click="$emit('click')"
  >
    <IconifyIcon
      :collection="$props.category"
      :name="$props.name"
    />
  </button>
</template>
