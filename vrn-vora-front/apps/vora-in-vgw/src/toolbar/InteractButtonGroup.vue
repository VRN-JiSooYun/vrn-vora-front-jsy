<script setup lang="ts">
import { useSubject } from '@vueuse/rxjs'
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'

const vm$ = useVoraMolstar()
const vm = vm$.vm!

const interactionEnabled = useSubject(vm.managers.structure.interaction.enabled)
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="string"
      name="Interact"
      title="Select Interacting Residues"
      class="w-auto px-2 noto-sans-kr text-[11px] font-extrabold"
      :class="{
        'bg-green-400! hover:bg-green-500! hover:active:bg-green-600!':
          interactionEnabled,
      }"
      :pressed="interactionEnabled"
      @click="interactionEnabled = !interactionEnabled"
    />
  </ButtonGroup>
</template>
