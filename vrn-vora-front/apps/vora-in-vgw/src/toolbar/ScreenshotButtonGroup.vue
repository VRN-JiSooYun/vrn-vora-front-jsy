<script setup lang="ts">
import {
  ButtonGroup,
  IconButton,
  IconifyIcon,
} from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import { useNotificationStore } from '../notification/store'
import { useSubject } from '@vueuse/rxjs'

const vm$ = useVoraMolstar()
const noti$ = useNotificationStore()

const helper = vm$.vm!.plugin.helpers.viewportScreenshot!

const paramState = useSubject(helper.behaviors.values)

async function copyImageToClipboard() {
  vm$.vm?.plugin.helpers.viewportScreenshot?.copyToClipboard()?.then(() => {
    noti$.push({
      service: 'screenshot',
      type: 'success',
      title: 'Copied to clipboard.',
      duration: 1000,
    })
  })
}

async function downloadImage() {
  vm$.vm?.plugin.helpers.viewportScreenshot?.download().then(() => {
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
    <div class="group relative">
      <IconButton
        preset="toolbar"
        category="codicon"
        name="device-camera"
        title="Take a screenshot"
      />
      <div
        class="hidden group-hover:flex absolute left-0 top-full w-50 bg-[#7f6fd3] flex-col items-stretch text-xs text-white"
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
</template>
