<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { superposeClient } from '../clients/SuperposeClient'
import { useVoraMolstar } from '../voramolstar/store'
import { useSubject } from '@vueuse/rxjs'
import { readonly } from 'vue'

const vm$ = useVoraMolstar()

const anySelection = readonly(
  useSubject(vm$.vm!.managers.interaction.anySelection),
)

let referenceFile: File | null = null

let mobileFiles: File[] = []

async function setReferenceFile() {
  const file = await window
    // @ts-ignore
    .showOpenFilePicker()
    .then((handles: any) => handles[0].getFile())
  referenceFile = file
  console.log(referenceFile)
}
async function pushMobile() {
  const file = await window
    // @ts-ignore
    .showOpenFilePicker()
    .then((handles: any) => handles[0].getFile())
  mobileFiles.push(file)
  console.log(mobileFiles)
}
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="codicon"
      name="close"
      title="Auto Fit"
      @click="setReferenceFile"
    />
    <IconButton
      preset="toolbar"
      category="codicon"
      name="close"
      title="Auto Fit"
      @click="pushMobile"
    />
    <IconButton
      preset="toolbar"
      category="codicon"
      name="close"
      title="Auto Fit"
      @click="superposeClient.alignTo(referenceFile!, mobileFiles)"
    />
  </ButtonGroup>
</template>
