<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue'
import { AgGridVue } from 'ag-grid-vue3' // Vue Data Grid Component
import {
  colorSchemeLightWarm,
  themeBalham,
  type CellValueChangedEvent,
} from 'ag-grid-community'
import { useLayoutStore } from '../../stores/layout'

/**
 * Type for layout$.layout.bottomPanel.activeDetail when active is 'dockingjob'
 */
export type DockingJobDetailActiveDetail = {
  queue: any[]
}

const layout$ = useLayoutStore()

const jobId = computed(() => {
  if (layout$.layout.bottomPanel.active !== 'dockingjob') return null
  // @ts-expect-error fast development
  return layout$.layout.bottomPanel.activeDetail?.id ?? null
})

const theme = themeBalham.withPart(colorSchemeLightWarm).withParams({
  fontFamily: 'Mona Sans',
  backgroundColor: 'rgba(255, 255, 255, 0.3)',
})

const rowData = ref([
  { id: 1, make: 'Tesla', model: 'Model Y', price: 64950, electric: true },
  { id: 2, make: 'Ford', model: 'F-Series', price: 33850, electric: false },
  { id: 3, make: 'Toyota', model: 'Corolla', price: 29600, electric: false },
  { id: 4, make: 'Tesla', model: 'Model Y', price: 64950, electric: true },
  { id: 5, make: 'Ford', model: 'F-Series', price: 33850, electric: false },
  { id: 6, make: 'Toyota', model: 'Corolla', price: 29600, electric: false },
  { id: 7, make: 'Tesla', model: 'Model Y', price: 64950, electric: true },
  { id: 8, make: 'Ford', model: 'F-Series', price: 33850, electric: false },
  { id: 9, make: 'Toyota', model: 'Corolla', price: 29600, electric: false },
  { id: 10, make: 'Tesla', model: 'Model Y', price: 64950, electric: true },
  { id: 11, make: 'Ford', model: 'F-Series', price: 33850, electric: false },
  { id: 12, make: 'Toyota', model: 'Corolla', price: 29600, electric: false },
  { id: 13, make: 'Tesla', model: 'Model Y', price: 64950, electric: true },
  { id: 14, make: 'Ford', model: 'F-Series', price: 33850, electric: false },
  { id: 15, make: 'GIRIN', model: 'Corolla', price: 29600, electric: false },
])

// Column Definitions: Defines the columns to be displayed.
const colDefs = ref([
  { field: 'make' },
  { field: 'model' },
  { field: 'price' },
  { field: 'electric', editable: true },
])

setTimeout(() => {
  // rowData.value.push({
  //   id: 16,
  //   make: 'Old',
  //   model: 'Car',
  //   price: 5000,
  //   electric: false,
  // })

  rowData.value[3]!.model! = 'Hyundai'
}, 5000)

watchEffect(() => {
  console.log('rowdata', rowData.value)
})

// const query
</script>

<template>
  <div
    v-if="jobId"
    class="w-full h-full"
  >
    <AgGridVue
      :rowData="rowData.slice(0, 2)"
      :columnDefs="colDefs"
      :getRowId="(a) => a.data.id.toString()"
      :theme="theme"
      class="mr-2"
      style="height: 150px"
    />
    <AgGridVue
      v-model="rowData"
      :columnDefs="colDefs"
      :getRowId="(a) => a.data.id.toString()"
      :theme="theme"
      class="mr-2"
      style="height: 250px"
    />
  </div>
</template>
