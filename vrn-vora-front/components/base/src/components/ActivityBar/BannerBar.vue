<script setup lang="ts">
import IconButton from '../Button/IconButton.vue'

defineEmits<{
  close: []
}>()
</script>

<template>
  <div class="h-[26px] bg-[#343a40] relative content-center text-white">
    <slot />

    <button class="absolute h-full top-0 right-0">
      <!-- default w:22px h:22px -->
      <!-- so i add padding 2 -> w:2+22+2px h:2+22+2px -->
      <!-- margin-right 1px for align with mainbar X button -->
      <IconButton
        class="p-[2px] mr-[1px]"
        preset="default"
        category="codicons"
        name="close"
        title="Close Banner"
        @click="$emit('close')"
      />
    </button>
  </div>
</template>
