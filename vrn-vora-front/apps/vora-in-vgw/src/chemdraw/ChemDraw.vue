<script setup lang="ts">
import { onMounted, onUnmounted, shallowRef, useTemplateRef } from 'vue'
import { initChemDrawDirect } from './init'
import type { ChemDrawDirect } from './types/ChemDrawDirect'
import { useResizeObserver } from '@vueuse/core'

const emit = defineEmits<{
  smiles: [string]
}>()

const elementRef = useTemplateRef('element')
const cddRef = shallowRef<ChemDrawDirect>()

useResizeObserver(elementRef, () => {
  cddRef.value?.fitToContainer()
})

onMounted(() => {
  initChemDrawDirect({ element: elementRef.value! })
    .then((cdd) => {
      cdd.fitToContainer()
      cdd.setContentChangedHandler((event) => {
        cdd.getSMILES((content) => {
          emit('smiles', content)
        })
      })
      cddRef.value = cdd
    })
    .catch((error) => {
      console.error('Error initializing ChemDraw Direct:', error)
    })

  onUnmounted(() => {
    cddRef.value = undefined
  })
})

defineExpose({
  cddRef,
})
</script>

<template>
  <!-- Currently minWidth is 300px (by configuration) -->
  <div ref="element"></div>
</template>
