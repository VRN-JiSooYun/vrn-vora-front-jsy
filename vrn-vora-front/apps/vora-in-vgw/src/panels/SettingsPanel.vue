<script setup lang="ts">
import { useSubject } from '@vueuse/rxjs'
import { Color } from 'molstar/lib/mol-util/color'
import {
  ColorPicker,
  PanelBase,
  PanelSection,
} from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import { useNotificationStore } from '../notification/store'

const vm$ = useVoraMolstar()
const vm = vm$.vm!

const backgroundColor = useSubject(vm.managers.setting.backgroundColor)
const cameraMode = useSubject(vm.managers.setting.cameraMode)
const occlusion = useSubject(vm.managers.setting.occlusion)
const shadow = useSubject(vm.managers.setting.shadow)
const outline = useSubject(vm.managers.setting.outline)
const depthOfField = useSubject(vm.managers.setting.depthOfField)
const cameraAxisVisible = useSubject(vm.managers.setting.cameraAxisVisible)

const pixelScale = useSubject(vm.managers.setting.pixelScale)
</script>

<template>
  <PanelBase title="Settings">
    <PanelSection title="Rendering">
      <div class="p-2.5 pt-2 pb-4 flex flex-col gap-4">
        <fieldset>
          <legend>Background Color</legend>
          <ColorPicker
            :color="Color.toHexStyle(backgroundColor) as `#${string}`"
            class="h-[150px]"
            @change="vm.managers.setting.setBackgroundColor($event)"
          />
        </fieldset>

        <fieldset>
          <legend>Camera Mode</legend>
          <label class="text-xs mr-1.5">
            <input
              type="radio"
              name="cameraMode"
              value="perspective"
              :checked="cameraMode === 'perspective'"
              @change="vm.managers.setting.setCameraMode('perspective')"
            />
            Perspective
          </label>
          <label class="text-xs">
            <input
              type="radio"
              name="cameraMode"
              :checked="cameraMode === 'orthographic'"
              @change="vm.managers.setting.setCameraMode('orthographic')"
            />
            Orthographic
          </label>
        </fieldset>

        <fieldset>
          <legend>Occlusion</legend>
          <label class="text-xs mr-1.5">
            <input
              type="radio"
              name="occlusion"
              value="on"
              :checked="occlusion === 'on'"
              @change="vm.managers.setting.setOcclusion(true)"
            />
            On
          </label>
          <label class="text-xs">
            <input
              type="radio"
              name="occlusion"
              value="off"
              :checked="occlusion === 'off'"
              @change="vm.managers.setting.setOcclusion(false)"
            />
            Off
          </label>
        </fieldset>

        <fieldset>
          <legend>Shadow</legend>
          <label class="text-xs mr-1.5">
            <input
              type="radio"
              name="shadow"
              value="on"
              :checked="shadow === 'on'"
              @change="vm.managers.setting.setShadow(true)"
            />
            On
          </label>
          <label class="text-xs">
            <input
              type="radio"
              name="shadow"
              value="off"
              :checked="shadow === 'off'"
              @change="vm.managers.setting.setShadow(false)"
            />
            Off
          </label>
        </fieldset>

        <fieldset>
          <legend>Outline</legend>
          <label class="text-xs mr-1.5">
            <input
              type="radio"
              name="outline"
              value="on"
              :checked="outline === 'on'"
              @change="vm.managers.setting.setOutline(true)"
            />
            On
          </label>
          <label class="text-xs">
            <input
              type="radio"
              name="outline"
              value="off"
              :checked="outline === 'off'"
              @change="vm.managers.setting.setOutline(false)"
            />
            Off
          </label>
        </fieldset>

        <fieldset>
          <legend>Camera Axis Visiblity</legend>
          <label class="text-xs mr-1.5">
            <input
              type="radio"
              name="cameraAxisVisible"
              value="on"
              :checked="cameraAxisVisible === 'on'"
              @change="vm.managers.setting.setCameraAxis(true)"
            />
            On
          </label>
          <label class="text-xs">
            <input
              type="radio"
              name="cameraAxisVisible"
              value="off"
              :checked="cameraAxisVisible === 'off'"
              @change="vm.managers.setting.setCameraAxis(false)"
            />
            Off
          </label>
        </fieldset>

        <fieldset>
          <legend>Depth of Field</legend>
          <!-- TODO: parameter inputs -->
          <label class="text-xs mr-1.5">
            <input
              type="radio"
              name="depthOfField"
              value="on"
              :checked="depthOfField === 'on'"
              @change="vm.managers.setting.setDepthOfField(true)"
            />
            On
          </label>
          <label class="text-xs">
            <input
              type="radio"
              name="depthOfField"
              value="off"
              :checked="depthOfField === 'off'"
              @change="vm.managers.setting.setDepthOfField(false)"
            />
            Off
          </label>
        </fieldset>

        <fieldset>
          <legend>Pixel Scale</legend>
          <div class="flex flex-row items-center gap-2">
            <output class="text-sm w-10 google-sans-code">{{
              pixelScale
            }}</output>
            <input
              class="w-full text-xs p-1 border rounded"
              type="range"
              min="0.1"
              max="2"
              step="0.05"
              list="molstar-pixel-scale-values"
              :title="`Pixel Scale: ${pixelScale}`"
              :value="pixelScale"
              @input="
                vm.managers.setting.setPixelScale(
                  parseFloat(($event.target as HTMLInputElement).value),
                )
              "
            />
            <datalist id="molstar-pixel-scale-values">
              <option
                v-for="n in 39"
                :key="n"
                :value="(n * 0.05 + 0.05).toFixed(2)"
                :label="(n * 0.05 + 0.05).toFixed(2)"
              ></option>
            </datalist>
          </div>
        </fieldset>

        <fieldset>
          <legend>Quick Style</legend>

          <div class="flex flex-row gap-2">
            <button
              type="button"
              class="flex-1 bg-gray-700 hover:bg-gray-800 text-white font-bold text-xs px-1 py-1 mb-1.5 cursor-pointer disabled:cursor-not-allowed disabled:bg-black/50"
              @click="vm.managers.setting.setQuickStyle('default')"
            >
              default
            </button>
            <button
              type="button"
              class="flex-1 bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-xs px-1 py-1 mb-1.5 cursor-pointer disabled:cursor-not-allowed disabled:bg-black/50"
              @click="vm.managers.setting.setQuickStyle('illustrative')"
            >
              illustrative
            </button>
          </div>
        </fieldset>
      </div>
    </PanelSection>
    <PanelSection
      title="Advanced"
      :initial="{
        height: 100,
        open: false,
      }"
    >
      <div class="p-2.5 pt-2 pb-4 flex flex-col gap-4">
        <fieldset>
          <legend>Notification on OS</legend>
          <button
            type="button"
            class="bg-gray-700 hover:bg-gray-800 text-white font-bold text-xs w-full px-2 py-1 mb-1.5 cursor-pointer disabled:cursor-not-allowed disabled:bg-black/50"
            @click="
              useNotificationStore().checkAndRequestNotificationPermission()
            "
          >
            Allow
          </button>
        </fieldset>
      </div>
    </PanelSection>
  </PanelBase>
</template>

<style scoped>
legend {
  font-weight: 600;
  margin-bottom: 2px;
}
</style>
