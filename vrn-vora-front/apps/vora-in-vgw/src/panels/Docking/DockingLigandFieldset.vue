<script setup lang="ts">
import Simplebar from 'simplebar-vue'
import MoleculeStructure from '../../rdkit/MoleculeStructure.vue'
import { IconButton, IconifyIcon } from '@vrn-vora-front/components-base'
import { virtualCDD } from '../../chemdraw/init'
import { dockingClient } from '../../clients/DockingClient'
import type { LigandForDocking } from './types'

const props = defineProps<{
  ligands: LigandForDocking[] // required
}>()

const emit = defineEmits<{
  addligand: [LigandForDocking]
  removeligand: [smiles: string]
  clear: []
}>()

function handlePaste(event: ClipboardEvent) {
  const cdxmlOrSMILES = (event.clipboardData?.getData('text') ?? '').trim()
  const isXML = cdxmlOrSMILES.startsWith('<?xml')

  function validateAndAddLigand(smiles: string) {
    dockingClient
      .validateSMILES(smiles)
      .then(() => {
        if (props.ligands.some((ligand) => ligand.smiles === smiles)) {
          // TODO alert system
          alert('This ligand already exists.')
          return
        }

        emit('addligand', {
          name: `i${(props.ligands.length + 1).toString().padStart(3, '0')}`,
          smiles,
          pkaAdjust: false,
        })
      })
      .catch((error) => {
        // TODO alert system
        console.error('SMILES validation failed:', error)
        alert('Invalid SMILES format. Please check the input.')
      })
  }

  if (isXML) {
    virtualCDD.clear()
    virtualCDD.loadCDXML(cdxmlOrSMILES)
    virtualCDD.getSMILES((smiles) => {
      validateAndAddLigand(smiles)
    })
  } else {
    validateAndAddLigand(cdxmlOrSMILES)
  }
}
</script>

<template>
  <!-- YOU SHOULD ADD class w-full min-w-full max-w-full together -->
  <fieldset
    class="block border-l-2 border-black pl-2 pb-2 hover:bg-white/10 w-full max-w-full min-w-full"
  >
    <div class="mb-[6px] flex flex-row justify-between items-center">
      <span class="font-bold flex flex-row items-center gap-2">
        <span> Ligand </span>
        <span class="font-bold text-[12px] px-1 rounded-xl bg-white/50">{{
          ligands.length
        }}</span>
      </span>

      <div class="flex flex-row gap-1">
        <IconButton
          category="codicon"
          name="add"
          preset="default"
          title="Add Ligand"
          @click="emit('clear')"
        />
        <IconButton
          category="codicon"
          name="clear-all"
          preset="default"
          title="Clear Ligand"
          @click="emit('clear')"
        />
      </div>
    </div>

    <!-- Horizontal List -->
    <Simplebar
      class="mb-1 relative h-[170px] bg-black/20 rounded-sm overflow-x-auto select-auto"
      @paste="handlePaste"
    >
      <div class="py-[20px] px-[10px] flex flex-row flex-nowrap gap-2">
        <div
          v-for="ligand of ligands"
          :key="ligand.smiles"
          class="group/element relative"
        >
          <MoleculeStructure
            :structure="ligand.smiles"
            :width="200"
            :height="130"
            className="rounded-lg"
          />

          <div
            class="absolute top-1 right-1 invisible group-hover/element:visible flex flex-row items-center gap-1"
          >
            <IconifyIcon
              v-if="ligand.pkaAdjust !== false"
              collection="codicon"
              name="check"
              class="text-green-500"
              :title="`Pka Adjusted (${ligand.pkaAdjust})`"
            />
            <span v-if="ligand.pkaAdjust !== false">
              {{ ligand.pkaAdjust }}
            </span>

            <IconButton
              category="codicon"
              name="edit"
              preset="toolbar"
              class="text-black"
              title="Edit Ligand"
            />

            <IconButton
              category="codicon"
              name="trash"
              preset="toolbar"
              class="text-black"
              title="Remove Ligand"
              @click="emit('removeligand', ligand.smiles)"
            />
          </div>

          <div
            class="absolute bottom-1 left-0 w-full min-w-full max-w-full text-xs text-white overflow-hidden text-ellipsis bg-black/50 px-1"
            :title="ligand.smiles"
          >
            {{ ligand.smiles }}
          </div>
        </div>

        <p
          v-if="ligands.length === 0"
          class="w-full mt-12 text-center align-middle text-md text-black/80"
        >
          Paste from ChemDraw or SMILES
        </p>
      </div>
    </Simplebar>
  </fieldset>
</template>
