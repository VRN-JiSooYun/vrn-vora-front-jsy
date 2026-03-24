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
const pickScale = useSubject(vm.managers.setting.pickScale)
const resolutionMode = useSubject(vm.managers.setting.resolutionMode)
const transparencyMode = useSubject(vm.managers.setting.transparencyMode)
const postprocessingEnabled = useSubject(
  vm.managers.setting.postprocessingEnabled,
)
const antialiasingEnabled = useSubject(vm.managers.setting.antialiasingEnabled)
const sharpeningEnabled = useSubject(vm.managers.setting.sharpeningEnabled)
const bloomEnabled = useSubject(vm.managers.setting.bloomEnabled)
const cameraFogEnabled = useSubject(vm.managers.setting.cameraFogEnabled)
const dpoitIterations = useSubject(vm.managers.setting.dpoitIterations)
const pickPadding = useSubject(vm.managers.setting.pickPadding)
const multiSampleMode = useSubject(vm.managers.setting.multiSampleMode)
const multiSampleSampleLevel = useSubject(
  vm.managers.setting.multiSampleSampleLevel,
)
const multiSampleReduceFlicker = useSubject(
  vm.managers.setting.multiSampleReduceFlicker,
)
const multiSampleReuseOcclusion = useSubject(
  vm.managers.setting.multiSampleReuseOcclusion,
)
const hiZEnabled = useSubject(vm.managers.setting.hiZEnabled)
const illuminationEnabled = useSubject(vm.managers.setting.illuminationEnabled)
</script>

<template>
  <PanelBase title="Settings">
    <PanelSection title="Rendering">
      <div class="p-2.5 pt-2 pb-4 flex flex-col gap-3">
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

        <details class="rounded border border-black/15 bg-black/3 px-2 py-1">
          <summary class="cursor-pointer text-xs font-semibold select-none">
            Canvas Fine Tuning
          </summary>
          <div class="mt-2 flex flex-col gap-3">
            <fieldset>
              <legend>Pick Scale</legend>
              <div class="flex flex-row items-center gap-2">
                <output class="text-sm w-10 google-sans-code">{{
                  pickScale
                }}</output>
                <input
                  class="w-full text-xs p-1 border rounded"
                  type="range"
                  min="0.1"
                  max="1"
                  step="0.05"
                  :title="`Pick Scale: ${pickScale}`"
                  :value="pickScale"
                  @input="
                    vm.managers.setting.setPickScale(
                      parseFloat(($event.target as HTMLInputElement).value),
                    )
                  "
                />
              </div>
            </fieldset>

            <fieldset>
              <legend>Resolution Mode</legend>
              <label class="text-xs mr-1.5">
                <input
                  type="radio"
                  name="resolutionMode"
                  :checked="resolutionMode === 'auto'"
                  @change="vm.managers.setting.setResolutionMode('auto')"
                />
                Auto
              </label>
              <label class="text-xs mr-1.5">
                <input
                  type="radio"
                  name="resolutionMode"
                  :checked="resolutionMode === 'scaled'"
                  @change="vm.managers.setting.setResolutionMode('scaled')"
                />
                Scaled
              </label>
              <label class="text-xs">
                <input
                  type="radio"
                  name="resolutionMode"
                  :checked="resolutionMode === 'native'"
                  @change="vm.managers.setting.setResolutionMode('native')"
                />
                Native
              </label>
            </fieldset>

            <fieldset>
              <legend>Transparency Mode</legend>
              <label class="text-xs mr-1.5">
                <input
                  type="radio"
                  name="transparencyMode"
                  :checked="transparencyMode === 'blended'"
                  @change="vm.managers.setting.setTransparencyMode('blended')"
                />
                Blended
              </label>
              <label class="text-xs mr-1.5">
                <input
                  type="radio"
                  name="transparencyMode"
                  :checked="transparencyMode === 'wboit'"
                  @change="vm.managers.setting.setTransparencyMode('wboit')"
                />
                WBOIT
              </label>
              <label class="text-xs">
                <input
                  type="radio"
                  name="transparencyMode"
                  :checked="transparencyMode === 'dpoit'"
                  @change="vm.managers.setting.setTransparencyMode('dpoit')"
                />
                DPOIT
              </label>
            </fieldset>

            <fieldset>
              <legend>Pick Padding</legend>
              <div class="flex flex-row items-center gap-2">
                <output class="text-sm w-10 google-sans-code">{{
                  pickPadding
                }}</output>
                <input
                  class="w-full text-xs p-1 border rounded"
                  type="range"
                  min="0"
                  max="20"
                  step="1"
                  :title="`Pick Padding: ${pickPadding}`"
                  :value="pickPadding"
                  @input="
                    vm.managers.setting.setPickPadding(
                      parseInt(($event.target as HTMLInputElement).value),
                    )
                  "
                />
              </div>
            </fieldset>

            <fieldset>
              <legend>DPOIT Iterations</legend>
              <div class="flex flex-row items-center gap-2">
                <output class="text-sm w-10 google-sans-code">{{
                  dpoitIterations
                }}</output>
                <input
                  class="w-full text-xs p-1 border rounded"
                  type="range"
                  min="0"
                  max="8"
                  step="1"
                  :title="`DPOIT Iterations: ${dpoitIterations}`"
                  :value="dpoitIterations"
                  @input="
                    vm.managers.setting.setDpoitIterations(
                      parseInt(($event.target as HTMLInputElement).value),
                    )
                  "
                />
              </div>
            </fieldset>
          </div>
        </details>

        <details class="rounded border border-black/15 bg-black/3 px-2 py-1">
          <summary class="cursor-pointer text-xs font-semibold select-none">
            Postprocessing Details
          </summary>
          <div class="mt-2 flex flex-col gap-3">
            <fieldset>
              <legend>Postprocessing</legend>
              <label class="text-xs mr-1.5">
                <input
                  type="radio"
                  name="postprocessingEnabled"
                  :checked="postprocessingEnabled"
                  @change="vm.managers.setting.setPostprocessingEnabled(true)"
                />
                On
              </label>
              <label class="text-xs">
                <input
                  type="radio"
                  name="postprocessingEnabled"
                  :checked="!postprocessingEnabled"
                  @change="vm.managers.setting.setPostprocessingEnabled(false)"
                />
                Off
              </label>
            </fieldset>

            <fieldset>
              <legend>Antialiasing</legend>
              <label class="text-xs mr-1.5">
                <input
                  type="radio"
                  name="antialiasingEnabled"
                  :checked="antialiasingEnabled"
                  @change="vm.managers.setting.setAntialiasingEnabled(true)"
                />
                On
              </label>
              <label class="text-xs">
                <input
                  type="radio"
                  name="antialiasingEnabled"
                  :checked="!antialiasingEnabled"
                  @change="vm.managers.setting.setAntialiasingEnabled(false)"
                />
                Off
              </label>
            </fieldset>

            <fieldset>
              <legend>Sharpening</legend>
              <label class="text-xs mr-1.5">
                <input
                  type="radio"
                  name="sharpeningEnabled"
                  :checked="sharpeningEnabled"
                  @change="vm.managers.setting.setSharpeningEnabled(true)"
                />
                On
              </label>
              <label class="text-xs">
                <input
                  type="radio"
                  name="sharpeningEnabled"
                  :checked="!sharpeningEnabled"
                  @change="vm.managers.setting.setSharpeningEnabled(false)"
                />
                Off
              </label>
            </fieldset>

            <fieldset>
              <legend>Bloom</legend>
              <label class="text-xs mr-1.5">
                <input
                  type="radio"
                  name="bloomEnabled"
                  :checked="bloomEnabled"
                  @change="vm.managers.setting.setBloomEnabled(true)"
                />
                On
              </label>
              <label class="text-xs">
                <input
                  type="radio"
                  name="bloomEnabled"
                  :checked="!bloomEnabled"
                  @change="vm.managers.setting.setBloomEnabled(false)"
                />
                Off
              </label>
            </fieldset>

            <fieldset>
              <legend>Camera Fog</legend>
              <label class="text-xs mr-1.5">
                <input
                  type="radio"
                  name="cameraFogEnabled"
                  :checked="cameraFogEnabled"
                  @change="vm.managers.setting.setCameraFogEnabled(true)"
                />
                On
              </label>
              <label class="text-xs">
                <input
                  type="radio"
                  name="cameraFogEnabled"
                  :checked="!cameraFogEnabled"
                  @change="vm.managers.setting.setCameraFogEnabled(false)"
                />
                Off
              </label>
            </fieldset>

            <fieldset>
              <legend>Multi Sample Mode</legend>
              <label class="text-xs mr-1.5">
                <input
                  type="radio"
                  name="multiSampleMode"
                  :checked="multiSampleMode === 'off'"
                  @change="vm.managers.setting.setMultiSampleMode('off')"
                />
                Off
              </label>
              <label class="text-xs mr-1.5">
                <input
                  type="radio"
                  name="multiSampleMode"
                  :checked="multiSampleMode === 'on'"
                  @change="vm.managers.setting.setMultiSampleMode('on')"
                />
                On
              </label>
              <label class="text-xs">
                <input
                  type="radio"
                  name="multiSampleMode"
                  :checked="multiSampleMode === 'temporal'"
                  @change="vm.managers.setting.setMultiSampleMode('temporal')"
                />
                Temporal
              </label>
            </fieldset>

            <fieldset>
              <legend>Multi Sample Level</legend>
              <div class="flex flex-row items-center gap-2">
                <output class="text-sm w-10 google-sans-code">{{
                  multiSampleSampleLevel
                }}</output>
                <input
                  class="w-full text-xs p-1 border rounded"
                  type="range"
                  min="0"
                  max="8"
                  step="1"
                  :title="`Multi Sample Level: ${multiSampleSampleLevel}`"
                  :value="multiSampleSampleLevel"
                  @input="
                    vm.managers.setting.setMultiSampleSampleLevel(
                      parseInt(($event.target as HTMLInputElement).value),
                    )
                  "
                />
              </div>
            </fieldset>

            <fieldset>
              <legend>Reduce Flicker</legend>
              <label class="text-xs mr-1.5">
                <input
                  type="radio"
                  name="multiSampleReduceFlicker"
                  :checked="multiSampleReduceFlicker"
                  @change="
                    vm.managers.setting.setMultiSampleReduceFlicker(true)
                  "
                />
                On
              </label>
              <label class="text-xs">
                <input
                  type="radio"
                  name="multiSampleReduceFlicker"
                  :checked="!multiSampleReduceFlicker"
                  @change="
                    vm.managers.setting.setMultiSampleReduceFlicker(false)
                  "
                />
                Off
              </label>
            </fieldset>

            <fieldset>
              <legend>Reuse Occlusion</legend>
              <label class="text-xs mr-1.5">
                <input
                  type="radio"
                  name="multiSampleReuseOcclusion"
                  :checked="multiSampleReuseOcclusion"
                  @change="
                    vm.managers.setting.setMultiSampleReuseOcclusion(true)
                  "
                />
                On
              </label>
              <label class="text-xs">
                <input
                  type="radio"
                  name="multiSampleReuseOcclusion"
                  :checked="!multiSampleReuseOcclusion"
                  @change="
                    vm.managers.setting.setMultiSampleReuseOcclusion(false)
                  "
                />
                Off
              </label>
            </fieldset>

            <fieldset>
              <legend>Hi-Z</legend>
              <label class="text-xs mr-1.5">
                <input
                  type="radio"
                  name="hiZEnabled"
                  :checked="hiZEnabled"
                  @change="vm.managers.setting.setHiZEnabled(true)"
                />
                On
              </label>
              <label class="text-xs">
                <input
                  type="radio"
                  name="hiZEnabled"
                  :checked="!hiZEnabled"
                  @change="vm.managers.setting.setHiZEnabled(false)"
                />
                Off
              </label>
            </fieldset>

            <fieldset>
              <legend>Illumination</legend>
              <label class="text-xs mr-1.5">
                <input
                  type="radio"
                  name="illuminationEnabled"
                  :checked="illuminationEnabled"
                  @change="vm.managers.setting.setIlluminationEnabled(true)"
                />
                On
              </label>
              <label class="text-xs">
                <input
                  type="radio"
                  name="illuminationEnabled"
                  :checked="!illuminationEnabled"
                  @change="vm.managers.setting.setIlluminationEnabled(false)"
                />
                Off
              </label>
            </fieldset>
          </div>
        </details>

        <fieldset>
          <legend>Canvas Preset</legend>

          <div class="flex flex-row gap-2">
            <button
              type="button"
              class="flex-1 bg-slate-700 hover:bg-slate-800 text-white font-bold text-xs px-1 py-1 mb-1.5 cursor-pointer disabled:cursor-not-allowed disabled:bg-black/50"
              @click="vm.managers.setting.setCanvasPreset('default')"
            >
              default
            </button>
            <button
              type="button"
              class="flex-1 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-1 py-1 mb-1.5 cursor-pointer disabled:cursor-not-allowed disabled:bg-black/50"
              @click="vm.managers.setting.setCanvasPreset('performance')"
            >
              performance
            </button>
            <button
              type="button"
              class="flex-1 bg-indigo-700 hover:bg-indigo-800 text-white font-bold text-xs px-1 py-1 mb-1.5 cursor-pointer disabled:cursor-not-allowed disabled:bg-black/50"
              @click="vm.managers.setting.setCanvasPreset('quality')"
            >
              quality
            </button>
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
