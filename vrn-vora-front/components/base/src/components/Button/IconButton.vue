<script setup lang="ts">
import IconifyIcon from '../IconifyIcon.vue'

defineProps<{
  preset: 'default' | 'toolbar' | 'panel' | 'section-header'
  category: 'codicon' | 'mdi' | 'bi' | 'fluent'
  name: string
  disabled?: boolean
  title?: string
  pressed?: boolean
}>()
</script>

<template>
  <button
    type="button"
    :disabled="$props.disabled"
    :title="$props.title"
    class="shrink-0 flex items-center justify-center not-disabled:hover:cursor-pointer not-disabled:hover:active:outline-offset-2 not-disabled:hover:active:outline-1"
    :class="{
      // PANEL PRESET
      'panel-preset text-3xl text-white/40 hover:text-white/80 hover:active:text-white rounded-xs':
        $props.preset === 'panel',

      // TOOLBAR PRESET
      'toolbar-preset w-[32px] h-[30px] rounded-xs':
        $props.preset === 'toolbar',
      'toolbar-preset bg-black/20 hover:bg-black/40 hover:active:bg-black/60 text-white':
        $props.preset === 'toolbar' && !$props.disabled,
      'toolbar-preset bg-black/10 text-white/50':
        $props.preset === 'toolbar' && $props.disabled,

      // DEFAULT PRESET
      'default-preset h-[22px] w-[22px] rounded-md':
        $props.preset === 'default',
      'default-preset hover:bg-black/10 hover:active:bg-black/30 text-white':
        $props.preset === 'default' && !$props.disabled,
      'default-preset text-white/30':
        $props.preset === 'default' && $props.disabled,

      // SECTION HEADER PRESET
      'section-header-preset h-[16px] w-[16px] p-px text-[14px] rounded-xs':
        $props.preset === 'section-header',
      'section-header-preset hover:bg-black/10 hover:active:bg-black/30 text-white':
        $props.preset === 'section-header' && !$props.disabled,
      'section-header-preset text-white/30':
        $props.preset === 'section-header' && $props.disabled,

      'pressed-state inset-shadow-sm inset-shadow-black':
        $props.pressed === true,
    }"
  >
    <IconifyIcon
      :collection="$props.category"
      :name="$props.name"
    />
  </button>
</template>
