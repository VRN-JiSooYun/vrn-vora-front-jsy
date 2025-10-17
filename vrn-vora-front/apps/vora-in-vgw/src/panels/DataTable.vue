<script setup lang="ts">
import { AgGridVue } from 'ag-grid-vue3'
import { useVoraMolstar } from '../voramolstar/store'
import { colorSchemeLightWarm, themeBalham } from 'ag-grid-community'

const vm$ = useVoraMolstar()

const theme = themeBalham.withPart(colorSchemeLightWarm).withParams({
  fontFamily: 'Mona Sans',
  backgroundColor: 'rgba(255, 255, 255, 0.3)',
})
</script>

<template>
  <div class="w-full h-full flex flex-row items-stretch">
    <div class="bg-amber-100 flex flex-col items-stretch pt-[26px] border">
      <button
        type="button"
        class="bg-red-300"
      >
        맨위
      </button>
      <button
        type="button"
        class="bg-red-300"
      >
        위
      </button>
      <button
        type="button"
        class="bg-red-300"
      >
        아래
      </button>
      <button
        type="button"
        class="bg-red-300"
      >
        맨아래
      </button>
    </div>
    <AgGridVue
      class="flex-1 w-full h-full"
      :theme="theme"
      :getRowId="(event) => event.data.id"
      :columnDefs="[{ field: 'id', headerName: 'id', initialWidth: 100 }]"
      :rowData="[{ id: '123' }]"
    />
  </div>
</template>
