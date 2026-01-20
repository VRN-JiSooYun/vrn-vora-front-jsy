<script setup lang="ts">
import { reactive, ref, watchEffect } from 'vue'
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import MoleculeStructure from '../../rdkit/MoleculeStructure.vue'
import { IconButton, IconifyIcon } from '@vrn-vora-front/components-base'
import { virtualCDD } from '../../chemdraw/init'
import { dockingClient } from '../../clients/DockingClient'
import type { LigandForDocking } from './types'
import ChemDraw from '../../chemdraw/ChemDraw.vue'
import { useNotificationStore } from '../../notification/store'
import { vFocus } from '../../utils/directives/focus'
import { vOnClickOutside } from '@vueuse/components'

const props = defineProps<{
  ligands: LigandForDocking[] // required
}>()

const emit = defineEmits<{
  addligand: [ligand: LigandForDocking]
  updateligand: [originalSmiles: string, updated: LigandForDocking]
  removeligand: [smiles: string]
  reset: []
}>()

const noti$ = useNotificationStore()

const NeutralPH = 7.4

const isSimpleLigandNameEditing = ref(null as string | null)
const isSimpleLigandNameEditingInProgress = ref('')
function startSimpleEditingLigandName(currentLigandName: string) {
  isSimpleLigandNameEditingInProgress.value = currentLigandName
  isSimpleLigandNameEditing.value = currentLigandName
}
function closeSimpleEditingLigandName() {
  isSimpleLigandNameEditing.value = null
  isSimpleLigandNameEditingInProgress.value = ''
}

function submitNewLigandName(ligand: LigandForDocking, newName: string) {
  emit('updateligand', ligand.smiles, {
    ...ligand,
    name: newName.trim().replaceAll(' ', '_'),
  })
  closeSimpleEditingLigandName()
}

const editingDetails = reactive({
  isOpen: false,

  originalName: null as string | null,
  originalSmiles: null as string | null,
  originalPh: NeutralPH as number,
  originalPkaAdjust: false,

  workingName: '' as string,
  workingSmiles: '' as string,
  workingSmilesValid: 'checking' as 'checking' | 'valid' | 'invalid',
  workingPh: NeutralPH as number,
  workingPkaAdjust: false,
})
const inAdjustingPka = ref(false)

function openEditorWithNothing() {
  editingDetails.isOpen = true

  editingDetails.originalName = null
  editingDetails.originalSmiles = null
  editingDetails.originalPh = NeutralPH
  editingDetails.originalPkaAdjust = false

  editingDetails.workingName = `i${(props.ligands.length + 1).toString().padStart(3, '0')}`
  editingDetails.workingSmiles = ''
  editingDetails.workingSmilesValid = 'checking'
  editingDetails.workingPh = NeutralPH
  editingDetails.workingPkaAdjust = false
}

function openEditorWithExisted(ligand: LigandForDocking) {
  editingDetails.isOpen = true

  editingDetails.originalName = ligand.name
  editingDetails.originalSmiles = ligand.smiles
  editingDetails.originalPh = ligand.ph
  editingDetails.originalPkaAdjust = ligand.pkaAdjust

  editingDetails.workingName = ligand.name
  editingDetails.workingSmiles = ligand.smiles
  editingDetails.workingSmilesValid = 'valid'
  editingDetails.workingPh = ligand.ph
  editingDetails.workingPkaAdjust = ligand.pkaAdjust
}

function handleSmilesChanged(smiles: string) {
  if (smiles === editingDetails.workingSmiles) return

  editingDetails.workingSmiles = smiles
  editingDetails.workingPkaAdjust = false
}
function handlePhChanged(ph: number | string) {
  editingDetails.workingPh = typeof ph === 'string' ? parseFloat(ph) : ph
  editingDetails.workingPkaAdjust = false
}

watchEffect(() => {
  editingDetails.workingSmilesValid = 'checking'

  if (editingDetails.workingSmiles.length === 0) {
    editingDetails.workingSmilesValid = 'invalid'
    return
  }

  dockingClient
    .validateSMILES(editingDetails.workingSmiles)
    .then(() => {
      editingDetails.workingSmilesValid = 'valid'
    })
    .catch(() => {
      editingDetails.workingSmilesValid = 'invalid'
    })
})

function requestPkaAdjusting() {
  if (
    !editingDetails.workingSmilesValid ||
    editingDetails.workingSmiles.length === 0
  )
    return

  inAdjustingPka.value = true
  dockingClient
    .adjustSMILES(editingDetails.workingSmiles, editingDetails.workingPh)
    .then((adjusted) => {
      editingDetails.workingSmiles = adjusted.smiles
      editingDetails.workingPkaAdjust = true
    })
    .catch((error) => {
      useNotificationStore().push({
        service: 'docking',
        type: 'error',
        title: 'pKa Adjustment Failed',
      })
    })
    .finally(() => {
      inAdjustingPka.value = false
    })
}

function requestSimplePkaAdjusting(ligand: LigandForDocking) {
  const PHForSimpleAdjust = 7.4

  dockingClient
    .adjustSMILES(ligand.smiles, PHForSimpleAdjust)
    .then((adjusted) => {
      ligand.smiles = adjusted.smiles
      ligand.pkaAdjust = true
    })
    .catch((error) => {
      useNotificationStore().push({
        service: 'docking',
        type: 'error',
        title: 'pKa Adjustment Failed',
      })
    })
}

function completeEdit() {
  if (editingDetails.originalSmiles == null) {
    if (
      props.ligands.some(
        (ligand) => ligand.smiles === editingDetails.workingSmiles,
      )
      // smile is duplicated
    ) {
      noti$.push({
        service: 'docking',
        type: 'error',
        title: 'Failed to add ligand',
        detail: 'This ligand already exists.',
      })
      return
    }

    emit('addligand', {
      name: editingDetails.workingName.trim().replaceAll(' ', '_'),
      smiles: editingDetails.workingSmiles,
      ph: editingDetails.workingPh,
      pkaAdjust: editingDetails.workingPkaAdjust,
    })
  } else {
    if (
      props.ligands
        .filter((ligand) => ligand.smiles !== editingDetails.originalSmiles)
        .some((ligand) => ligand.smiles === editingDetails.workingSmiles)
      // smile is duplicated
    ) {
      noti$.push({
        service: 'docking',
        type: 'error',
        title: 'Failed to add ligand',
        detail: 'This ligand already exists.',
      })
      return
    }

    emit('updateligand', editingDetails.originalSmiles, {
      name: editingDetails.workingName.trim().replaceAll(' ', '_'),
      smiles: editingDetails.workingSmiles,
      ph: editingDetails.workingPh,
      pkaAdjust: editingDetails.workingPkaAdjust,
    })
  }
  editingDetails.isOpen = false
}

function handlePaste(event: ClipboardEvent) {
  const cdxmlOrSMILES = (event.clipboardData?.getData('text') ?? '').trim()
  const isXML = cdxmlOrSMILES.startsWith('<?xml')

  function validateAndAddLigand(smiles: string) {
    dockingClient
      .validateSMILES(smiles)
      .then(() => {
        if (props.ligands.some((ligand) => ligand.smiles === smiles)) {
          noti$.push({
            service: 'docking',
            type: 'error',
            title: 'Failed to add ligand',
            detail: 'This ligand already exists.',
          })
          return
        }

        emit('addligand', {
          name: `i${(props.ligands.length + 1).toString().padStart(3, '0')}`,
          smiles,
          ph: NeutralPH,
          pkaAdjust: false,
        })
      })
      .catch((error) => {
        noti$.push({
          service: 'docking',
          type: 'error',
          title: 'Failed to add ligand',
          detail: 'Invalid SMILES format. Please check the input.',
        })
      })
  }

  if (isXML) {
    virtualCDD.clear()
    virtualCDD.loadCDXML(cdxmlOrSMILES)
    virtualCDD.getSMILES((smiles) => validateAndAddLigand(smiles))
  } else {
    validateAndAddLigand(cdxmlOrSMILES)
  }
}
</script>

<template>
  <!-- YOU SHOULD ADD class w-full min-w-full max-w-full together -->
  <fieldset
    class="block border-l-2 border-black pl-2 hover:bg-white/10 w-full max-w-full min-w-full"
  >
    <div class="mb-[6px] flex flex-row justify-between items-center">
      <span class="font-bold flex flex-row items-center gap-2">
        <span class="text-sm"> Ligand </span>
        <span class="font-bold text-xs px-1 rounded-xl bg-white/50">{{
          ligands.length
        }}</span>
      </span>

      <div class="flex flex-row gap-1">
        <IconButton
          v-if="editingDetails.isOpen"
          category="codicon"
          name="close"
          preset="default"
          title="Close Editor"
          @click="editingDetails.isOpen = false"
        />
        <IconButton
          v-else
          category="codicon"
          name="add"
          preset="default"
          title="Add Ligand"
          @click="openEditorWithNothing"
        />

        <IconButton
          category="fluent"
          name="arrow-reset-24-filled"
          preset="default"
          title="Clear Ligand"
          :disabled="editingDetails.isOpen"
          @click="emit('reset')"
        />
      </div>
    </div>

    <!-- Horizontal List -->
    <div class="relative">
      <OverlayScrollbarsComponent
        v-show="!editingDetails.isOpen"
        :defer="true"
        :options="{
          scrollbars: {
            autoHide: 'never',
          },
        }"
        class="mb-1 relative h-[170px] bg-white rounded-sm overflow-x-auto select-auto"
        @paste="handlePaste"
      >
        <div
          class="px-[10px] h-[170px] flex flex-row items-center flex-nowrap gap-2"
        >
          <!-- per element -->
          <div
            v-for="ligand of ligands"
            :key="ligand.smiles"
            class="group/element border border-gray-500 shadow-md/20 relative"
          >
            <p
              class="w-[200px] text-xs text-white flex flex-row bg-black/50 px-1"
            >
              <span
                v-show="isSimpleLigandNameEditing !== ligand.name"
                class="font-semibold flex-1 truncate"
                :title="ligand.name"
                @dblclick="startSimpleEditingLigandName(ligand.name)"
              >
                {{ ligand.name }}
              </span>

              <input
                v-if="isSimpleLigandNameEditing === ligand.name"
                v-model="isSimpleLigandNameEditingInProgress"
                v-focus
                v-on-click-outside="closeSimpleEditingLigandName"
                type="text"
                class="bg-white text-black rounded-sm outline-1 pl-1"
                @keydown.esc="closeSimpleEditingLigandName"
                @keydown.enter="
                  (isSimpleLigandNameEditing?.trim() ?? '').length > 0 &&
                  submitNewLigandName(
                    ligand,
                    isSimpleLigandNameEditingInProgress,
                  )
                "
              />

              <span
                v-if="ligand.pkaAdjust"
                class="shrink-0 flex flex-row items-center gap-1"
              >
                <IconifyIcon
                  collection="mdi"
                  name="check-bold"
                  class="text-green-500"
                />
                <span>
                  pH
                  {{ ligand.ph }}
                </span>
              </span>
            </p>
            <div class="relative">
              <MoleculeStructure
                :structure="ligand.smiles"
                :width="200"
                :height="130"
                className="rounded-lg"
              />
              <div
                class="absolute top-1 right-1 invisible group-hover/element:visible flex flex-row items-center gap-1"
              >
                <IconButton
                  v-if="ligand.pkaAdjust !== true"
                  category="string"
                  name="H⁺"
                  preset="toolbar"
                  class="text-black font-extrabold text-[16px]"
                  title="Adjust pKa"
                  @click="requestSimplePkaAdjusting(ligand)"
                />

                <IconButton
                  category="codicon"
                  name="edit"
                  preset="toolbar"
                  class="text-black"
                  title="Edit Ligand"
                  @click="openEditorWithExisted(ligand)"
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
            </div>
          </div>

          <p
            v-if="ligands.length === 0"
            class="w-full text-center align-middle text-black"
          >
            Paste from ChemDraw or SMILES
          </p>
        </div>
      </OverlayScrollbarsComponent>

      <div
        v-if="editingDetails.isOpen"
        class="flex flex-col gap-1"
      >
        <ChemDraw
          class="w-full h-[300px]"
          :smiles="editingDetails.workingSmiles"
          @smiles="handleSmilesChanged"
        />
        <label class="flex flex-row gap-2 justify-between">
          <input
            type="text"
            class="w-full max-w-full bg-white rounded-sm outline-0 focus:border-2 text-left text-xs pl-2 disabled:cursor-not-allowed"
            :class="{
              'border border-red-500':
                editingDetails.workingSmilesValid === 'invalid',
              'border border-green-500':
                editingDetails.workingSmilesValid === 'valid',
              'border border-yellow-500':
                editingDetails.workingSmilesValid === 'checking',
            }"
            placeholder="O=C(C(N(C)C=N1)=C1N2C)N(C)C2=O"
            :value="editingDetails.workingSmiles"
            @input="
              handleSmilesChanged(
                ($event.target as HTMLInputElement).value ?? '',
              )
            "
          />
        </label>
        <div class="flex flex-row items-center gap-2">
          <span>pH</span>
          <input
            type="number"
            class="bg-white rounded-sm w-[4em] text-right gap-to-spin disabled:cursor-not-allowed"
            min="0"
            max="14"
            step="0.1"
            :value="editingDetails.workingPh"
            @input="
              handlePhChanged(
                ($event.target as HTMLInputElement).value ?? NeutralPH,
              )
            "
          />
          <button
            type="button"
            title="Powered by the ChemAxon pKa module"
            class="bg-green-600 hover:bg-green-700 text-white font-bold text-xs px-2 py-[3px] cursor-pointer disabled:bg-black/50 disabled:cursor-not-allowed"
            :disabled="
              editingDetails.workingSmilesValid !== 'valid' ||
              editingDetails.workingSmiles.length === 0 ||
              inAdjustingPka
            "
            @click="requestPkaAdjusting"
          >
            {{
              editingDetails.workingPkaAdjust ? 'pKa adjusted ✅' : 'Adjust pKa'
            }}
          </button>
        </div>

        <label class="flex flex-row gap-2 justify-between">
          <span> Name </span>
          <input
            type="text"
            class="w-full bg-white rounded-sm outline-0 focus:border-2 text-left pl-2"
            placeholder="caffeine"
            :value="editingDetails.workingName"
            @input="
              editingDetails.workingName =
                ($event.target as HTMLInputElement).value ?? ''
            "
          />
        </label>
        <button
          type="button"
          class="w-full bg-purple-800 hover:bg-purple-900 text-white font-bold text-xs py-[3px] cursor-pointer disabled:bg-black/50 disabled:cursor-not-allowed"
          :disabled="
            editingDetails.workingSmilesValid !== 'valid' ||
            editingDetails.workingSmiles.length === 0 ||
            editingDetails.workingName.trim().length === 0
          "
          @click="completeEdit"
        >
          {{
            (editingDetails.originalSmiles === null
              ? 'Add Ligand'
              : 'Update Ligand') +
            (editingDetails.workingPkaAdjust ? ' with pKa Adjusted ✅' : '')
          }}
        </button>
      </div>
    </div>

    <!-- Editor -->
  </fieldset>
</template>

<style scoped>
input[type='number'].gap-to-spin::-webkit-inner-spin-button {
  margin-left: 8px;
}

@-moz-document url-prefix() {
  input[type='number'].gap-to-spin {
    -moz-appearance: textfield;
    padding-right: 8px;
  }
}
</style>
