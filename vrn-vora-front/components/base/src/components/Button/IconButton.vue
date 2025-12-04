<script setup lang="ts">
import { VoraCustom } from '../../assets/icons'
import IconifyIcon from '../IconifyIcon.vue'

defineProps<{
  preset: 'default' | 'toolbar' | 'panel' | 'section-header'
  category:
    | 'codicon'
    | 'mdi'
    | 'bi'
    | 'fluent'
    | 'iconoir'
    | 'custom'
    | 'string'
  name: string
  disabled?: boolean
  title?: string
  pressed?: boolean
}>()
</script>

<template>
  <button
    type="button"
    :disabled="disabled"
    :title="title"
    class="shrink-0 flex items-center justify-center not-disabled:hover:cursor-pointer not-disabled:hover:active:outline-offset-2 not-disabled:hover:active:outline-1"
    :class="{
      // PANEL PRESET
      'panel-preset text-3xl text-white/40 hover:text-white/80 hover:active:text-white rounded-xs':
        preset === 'panel',

      // TOOLBAR PRESET
      'toolbar-preset w-[32px] h-[30px] rounded-xs': preset === 'toolbar',
      'toolbar-preset bg-black/20 hover:bg-black/40 hover:active:bg-black/60 text-white':
        preset === 'toolbar' && !disabled,
      'toolbar-preset bg-black/10 text-white/50':
        preset === 'toolbar' && disabled,

      'toolbar-preset text-[20px]':
        preset === 'toolbar' &&
        (category === 'codicon' || category === 'fluent'),

      // DEFAULT PRESET
      'default-preset w-[22px] h-[22px] rounded-md': preset === 'default',
      'default-preset hover:bg-black/10 hover:active:bg-black/30 text-white':
        preset === 'default' && !disabled,
      'default-preset text-white/30': preset === 'default' && disabled,

      // SECTION HEADER PRESET
      'section-header-preset w-[16px] h-[16px] p-px text-[14px] rounded-xs':
        preset === 'section-header',
      'section-header-preset hover:bg-black/10 hover:active:bg-black/30 text-white':
        preset === 'section-header' && !disabled,
      'section-header-preset text-white/30':
        preset === 'section-header' && disabled,

      'pressed-state inset-shadow-sm inset-shadow-black': pressed === true,
    }"
  >
    <img
      v-if="category === 'custom'"
      class="object-contain"
      :src="VoraCustom[name as keyof VoraCustom]"
    />

    <span v-else-if="category === 'string'">
      {{ name }}
    </span>

    <IconifyIcon
      v-else
      :collection="category"
      :name="name"
    />

    <slot> </slot>
  </button>
</template>
