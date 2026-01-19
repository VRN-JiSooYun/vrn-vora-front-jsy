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

const props = defineProps<{
  smiles?: string | null | undefined // optional
}>()

const emit = defineEmits<{
  smiles: [string]
}>()

const elementRef = useTemplateRef('element')
const cddRef = shallowRef<ChemDrawDirect>()

const lastSmiles = shallowRef<string>('')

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
          lastSmiles.value = content
          emit('smiles', lastSmiles.value)

          // If RDKit sanitization is needed, uncomment below
          // but, using sanitized smiles may change user's original input
          // and trigger canvas rerendering unexpectedly.
          //
          // const sanitizedSmiles = rdkit.get_mol(content)?.get_smiles()
          // if (sanitizedSmiles) emit('smiles', sanitizedSmiles)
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
  if (
    props.smiles != null && // smiles is provided
    cddRef.value && // cdd is initialized
    props.smiles !== lastSmiles.value // and different from last emitted
  ) {
    // Load new smiles
    //
    // trigger full rerender even if same smiles is provided again
    // so need to check provided smiles is different from last emitted
    cddRef.value.loadSMILES(props.smiles, () => {})
  }
})
</script>

<template>
  <!-- Currently minWidth is 300px (by configuration) -->
  <div ref="element"></div>
</template>
