<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue'
import IconifyIcon from '../IconifyIcon.vue'

withDefaults(
  defineProps<{
    title: string
    height?: number
    isCollapsed?: boolean
  }>(),
  {
    height: undefined,
    isCollapsed: true,
  },
)

const containerRef = useTemplateRef('container')

onMounted(() => {
  console.log(containerRef.value!.parentElement)
  containerRef
    .value!.parentElement?.querySelectorAll('.panel-section')
    .forEach((el, key) => {
      console.log('panel-section element: ', el, key)
    })
  // console.log('containerRef.value!.parentElement?.children: ', containerRef.value!.parentElement?.children);
})

const emit = defineEmits<{
  toggleCollapsed: []
  resize: [diff: number]
  resizeend: []
}>()
</script>

<template>
  <div
    ref="container"
    class="panel-section"
    :style="{ height: 'auto' }"
  >
    <div
      class="flex flex-row items-center gap-2 pl-1 py-[1px] focus:outline-1 bg-[#7b7b7bdd] cursor-pointer"
      @click="emit('toggleCollapsed')"
    >
      <IconifyIcon
        collection="codicon"
        class="text-white"
        :name="$props.isCollapsed ? 'chevron-right' : 'chevron-down'"
      />
      <span class="uppercase text-xs font-semibold text-white/80">
        {{ $props.title }}
      </span>
    </div>

    <div
      v-show="!isCollapsed"
      class="max-h-fit"
    >
      <slot />
    </div>
  </div>
</template>
