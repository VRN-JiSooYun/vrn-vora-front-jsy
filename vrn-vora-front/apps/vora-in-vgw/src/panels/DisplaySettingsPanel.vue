<script setup lang="ts">
import { PanelCollapsible } from '@vrn-vora-front/components-base'
</script>

<template>
  <div>
    <PanelCollapsible title="CONTROL">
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
    </PanelCollapsible>
    <PanelCollapsible title="RENDERING">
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
        <input type="color" />
      </label>
    </PanelCollapsible>
    <PanelCollapsible title="APPLICATION">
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
    </PanelCollapsible>
  </div>
</template>
