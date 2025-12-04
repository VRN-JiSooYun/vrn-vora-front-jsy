<script setup lang="ts">
import { onActivated, ref } from 'vue'
import { PanelBase, PanelSection } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'

const vm$ = useVoraMolstar()
const backgroundColor = ref('')

function onBackgroundColorChange(event: Event) {
  const value = (event.target as HTMLInputElement).value
  vm$.vm?.managers.setting.setBackgroundColor(value)
}

onActivated(() => {
  backgroundColor.value = vm$.vm?.managers.setting.backgroundColor ?? ''
})
</script>

<template>
  <PanelBase title="Settings">
    <PanelSection title="RENDERING">
      <div class="p-1.5">
        <label>
          Background Color
          <input
            type="color"
            :value="backgroundColor"
            @input="onBackgroundColorChange"
          />
        </label>
      </div>
    </PanelSection>
  </PanelBase>
</template>
