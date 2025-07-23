<script setup lang="ts">
import { onActivated, ref } from 'vue'
import { PanelBase, PanelSection } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../stores/VoraMolstar'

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
    <PanelSection title="CONTROL">
      <div>Control Preset</div>

      <label>
        <input
          type="radio"
          name="preset"
          value="PyMOL"
          checked
        />
        PyMOL
      </label>

      <label>
        <input
          type="radio"
          name="preset"
          value="Schrödinger"
          checked
        />
        Schrödinger
      </label>

      <label>
        <input
          type="radio"
          name="preset"
          value="PyMOL"
          checked
        />
        Discovery Studio
      </label>

      <div>PZR Speed</div>
      <div>
        <label class="block mb-2">
          Pan
          <input
            type="range"
            min="0"
            max="100"
            value="50"
          />
        </label>
      </div>
      <div>
        <label class="block mb-2">
          Zoom
          <input
            type="range"
            min="0"
            max="100"
            value="50"
          />
        </label>
      </div>
      <div>
        <label class="block mb-2">
          Rotate
          <input
            type="range"
            min="0"
            max="100"
            value="50"
          />
        </label>
      </div>
    </PanelSection>
    <PanelSection title="RENDERING">
      <label class="block mb-2">
        Quality
        <input
          type="range"
          min="0"
          max="100"
          value="50"
        />
      </label>
      <label>
        Background Color
        <input
          type="color"
          :value="backgroundColor"
          @input="onBackgroundColorChange"
        />
      </label>
    </PanelSection>
    <PanelSection title="APPLICATION">
      <div>
        <div>Open Mode</div>
        <label>
          <input
            type="radio"
            name="openMode"
            value="window"
          />
          New Window
        </label>
        <label>
          <input
            type="radio"
            name="openMode"
            value="tab"
          />
          New Tab
        </label>
      </div>
    </PanelSection>
  </PanelBase>
</template>
