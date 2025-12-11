<script setup lang="ts">
import {
  onMounted,
  onUnmounted,
  shallowRef,
  useTemplateRef,
  watchEffect,
} from 'vue'
import { initChemDrawDirect } from './init'
import type { ChemDrawDirect } from './types/ChemDrawDirect'
import { useResizeObserver } from '@vueuse/core'
import { rdkit } from '../rdkit/rdkit'

const props = defineProps<{
  smiles?: string | null | undefined // optional
}>()

const emit = defineEmits<{
  smiles: [string]
}>()

const elementRef = useTemplateRef('element')
const cddRef = shallowRef<ChemDrawDirect>()

useResizeObserver(elementRef, () => {
  cddRef.value?.fitToContainer()
})

onMounted(() => {
  initChemDrawDirect({
    element: elementRef.value!,
    dataFormat: 'SMILES',
    data: props.smiles ? props.smiles : undefined,
  })
    .then((cdd) => {
      cdd.fitToContainer()
      cdd.setContentChangedHandler(() => {
        cdd.getSMILES((content) => {
          const sanitizedSmiles = rdkit.get_mol(content)?.get_smiles()
          if (sanitizedSmiles) emit('smiles', sanitizedSmiles)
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

watchEffect(() => {
  if (props.smiles != null && cddRef.value)
    cddRef.value.loadSMILES(props.smiles, () => {})
})
</script>

<template>
  <!-- Currently minWidth is 300px (by configuration) -->
  <div ref="element"></div>
</template>
