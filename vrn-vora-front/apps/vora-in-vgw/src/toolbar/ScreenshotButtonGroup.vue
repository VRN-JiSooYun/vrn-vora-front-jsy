<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  ButtonGroup,
  IconButton,
  IconifyIcon,
} from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import { useNotificationStore } from '../notification/store'
import { useSubject } from '@vueuse/rxjs'
import { useDialog } from '../dialog/useDialog'
import SessionFileDialog from './SessionFileDialog.vue'

const vm$ = useVoraMolstar()
const noti$ = useNotificationStore()

// --- Save / Load ---
const canSave = computed(() => vm$.includedModels.length > 0)
const sessionFileDialog = useDialog<'save' | 'load'>()

defineExpose({
  canSave,
  openSave: () => sessionFileDialog.reveal('save'),
})

// --- Screenshot ---
const helper = vm$.vm!.plugin.helpers.viewportScreenshot!

const paramState = useSubject(helper.behaviors.values)

type ScreenshotResolutionPreset = 'low' | 'medium' | 'high'

const selectedResolution = ref<ScreenshotResolutionPreset>('medium')

const resolutionObjectives = {
  low: 500,
  medium: 1000,
  high: 2000,
} as const

function applyResolution(preset: ScreenshotResolutionPreset) {
  const objective = resolutionObjectives[preset]

  const currentWidth = vm$.vm!.plugin.canvas3d?.webgl.gl.drawingBufferWidth ?? 0
  const currentHeight =
    vm$.vm!.plugin.canvas3d?.webgl.gl.drawingBufferHeight ?? 0

  if (currentWidth === 0 || currentHeight === 0) return

  const scale = objective / Math.min(currentWidth, currentHeight)

  const targetWidth = Math.max(1, Math.round(currentWidth * scale))
  const targetHeight = Math.max(1, Math.round(currentHeight * scale))

  helper.behaviors.values.next({
    ...paramState.value,
    resolution: {
      name: 'custom',
      params: {
        width: targetWidth,
        height: targetHeight,
      },
    },
  })
}

async function copyImageToClipboard() {
  applyResolution(selectedResolution.value)

  helper.copyToClipboard()?.then(() => {
    noti$.push({
      service: 'screenshot',
      type: 'success',
      title: 'Copied to clipboard.',
      duration: 1000,
    })
  })
}

async function downloadImage() {
  applyResolution(selectedResolution.value)

  helper.download().then(() => {
    noti$.push({
      service: 'screenshot',
      type: 'success',
      title: 'Screenshot downloaded.',
      duration: 1000,
    })
  })
}
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="custom"
      name="load"
      class="w-auto px-1.5 *:h-[20px] *:w-auto"
      title="Load session file"
      @click="sessionFileDialog.reveal('load')"
    />
    <IconButton
      preset="toolbar"
      category="custom"
      name="save"
      class="w-auto px-1.5 *:h-[20px] *:w-auto disabled:opacity-30"
      title="Save session file"
      :disabled="!canSave"
      @click="sessionFileDialog.reveal('save')"
    />
    <div class="group relative">
      <IconButton
        preset="toolbar"
        category="codicon"
        name="device-camera"
        class="*:scale-[110%] pt-0.5"
        title="Take a screenshot"
      />
      <div
        class="hidden group-hover:z-1 group-hover:flex absolute left-0 top-full w-50 bg-[#7f6fd3] flex-col items-stretch text-xs text-white"
      >
        <div class="flex flex-row">
          <button
            type="button"
            class="flex-1 py-1 bg-black/30 cursor-pointer inline-flex flex-row items-center justify-center gap-1"
            @click="copyImageToClipboard"
          >
            <IconifyIcon
              collection="codicon"
              name="copy"
            />
            <span> Copy </span>
          </button>
          <button
            type="button"
            class="flex-1 py-1 bg-black/30 cursor-pointer inline-flex flex-row items-center justify-center gap-1"
            @click="downloadImage"
          >
            <IconifyIcon
              collection="codicon"
              name="desktop-download"
            />
            <span> Download </span>
          </button>
        </div>

        <div class="flex flex-row border-t border-white/10">
          <div class="flex-1 py-1 grid place-items-center">Resolution</div>
          <div class="flex-1 flex flex-row">
            <button
              v-for="preset in ['low', 'medium', 'high'] as ScreenshotResolutionPreset[]"
              :key="preset"
              type="button"
              class="flex-1 px-[5px] py-1 cursor-pointer capitalize transition-colors"
              :class="
                selectedResolution === preset
                  ? 'bg-green-400! hover:bg-green-500! hover:active:bg-green-600! font-semibold text-white'
                  : 'bg-black/20 hover:bg-white/10'
              "
              @click="selectedResolution = preset"
            >
              {{ preset }}
            </button>
          </div>
        </div>

        <div class="flex flex-row">
          <div class="flex-1 py-1 grid place-items-center">Transparency</div>
          <div class="flex-1 py-1 grid place-items-center">
            <input
              type="checkbox"
              :value="paramState.transparent"
              @change="
                helper.behaviors.values.next({
                  ...paramState,
                  transparent: !paramState.transparent,
                })
              "
            />
          </div>
        </div>
      </div>
    </div>
  </ButtonGroup>

  <SessionFileDialog :dialog="sessionFileDialog" />
</template>
