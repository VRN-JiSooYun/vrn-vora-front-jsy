<script setup lang="ts">
import { PanelBase, PanelSection } from '@vrn-vora-front/components-base'
import { usePlugin } from '../stores/plugin'
import { PluginCommands } from 'molstar/lib/mol-plugin/commands'
import { Color } from 'molstar/lib/mol-util/color'
import { onActivated, ref } from 'vue'

const plugin$ = usePlugin()
const backgroundColor = ref('')

let changeBackgroundDispachted = NaN
function onBackgroundColorChange(event: Event) {
  const plugin = plugin$.plugin
  if (plugin == null) return

  const value = (event.target as HTMLInputElement).value
  const color = Color.fromHexStyle(value)

  cancelAnimationFrame(changeBackgroundDispachted)
  changeBackgroundDispachted = requestAnimationFrame(() => {
    plugin.commands.dispatch(PluginCommands.Canvas3D.SetSettings, {
      settings: {
        renderer: {
          ...plugin.canvas3d!.props.renderer,
          backgroundColor: color,
        },
      },
    })
    changeBackgroundDispachted = NaN
  })
}

onActivated(() => {
  if (plugin$.plugin == null) return

  const colorInNumber = plugin$.plugin.canvas3d!.props.renderer.backgroundColor
  const colorInHexString =
    `#${colorInNumber.toString(16).padStart(6, '0')}`.toLowerCase()

  backgroundColor.value = colorInHexString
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
