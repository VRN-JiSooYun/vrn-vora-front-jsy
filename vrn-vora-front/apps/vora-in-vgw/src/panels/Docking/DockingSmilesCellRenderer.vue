<script setup lang="ts">
import type { ICellRendererParams } from 'ag-grid-community'
import MoleculeStructure from '../../rdkit/MoleculeStructure.vue'

// AG Grid passes cell renderer parameters as props to the component.
// In Vue 3, the standard way is to define a 'params' prop if using the wrapper,
// or just access the values if they are passed flat.
// Based on the user's previous code, 'params' is passed as a nested object.
interface Props {
  params: ICellRendererParams
}

const props = defineProps<Props>()
</script>

<template>
  <div class="flex items-center h-full w-full">
    <div v-if="props.params.value">
      <MoleculeStructure
        :key="props.params.value"
        :structure="props.params.value"
        :width="150"
        :height="130"
        class-name="rounded-lg"
      />
      <p class="text-xs w-[200px] overflow-hidden text-ellipsis whitespace-nowrap">
        {{ props.params.value }}
      </p>
    </div>
    <span
      v-else
      class="text-gray-400"
    >
      -
    </span>
  </div>
</template>
