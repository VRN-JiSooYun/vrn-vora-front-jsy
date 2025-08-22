<script setup lang="ts">
import { computed, ref, useTemplateRef, watch, watchEffect } from 'vue'
import {
  ChemdrawLogo,
  IconButton,
  PanelBase,
  PanelSection,
} from '@vrn-vora-front/components-base'
import MoleculeStructure from '../rdkit/MoleculeStructure.vue'
import ChemDraw from '../chemdraw/ChemDraw.vue'
import { dockingClient } from '../clients/DockingClient'
import { watchDebounced } from '@vueuse/core'

const program = ref<'autodock_gpu' | 'glide'>('autodock_gpu')

// TODO
const proteinChains = ref<string[]>(['6LUB - A', '6LUB - BC', '6LUB - C'])
function addProteinChain(chain: string) {
  // TODO: cond A if different model, ignore addition request and show error
  // TODO: cond B if already added chain, ignore addition request
  // TODO: cond C then add chain

  proteinChains.value.push(chain)
}

const ligands = ref<string[]>([])
const chemdraw = useTemplateRef('chemdraw')
const isChemdrawDisplayed = ref(true)
const smiles = ref('')
const smilesValid = ref<boolean | 'empty' | 'checking'>('empty')
const ph = ref(7.4)

watch(smiles, (newSmiles) => {
  if (newSmiles === '') {
    smilesValid.value = 'empty'
  } else {
    smilesValid.value = 'checking'
  }
})
watchDebounced(
  smiles,
  () => {
    if (smiles.value === '') {
      smilesValid.value = 'empty'
    } else {
      smilesValid.value = 'checking'
      dockingClient
        .validateSMILES(smiles.value)
        .then(() => {
          smilesValid.value = true
        })
        .catch(() => {
          smilesValid.value = false
        })
    }
  },
  { debounce: 500 },
)

function handleSmilesInputDirectly(event: Event) {
  if (event.target instanceof HTMLInputElement) {
    smiles.value = event.target.value
    chemdraw.value?.cddRef?.loadSMILES(smiles.value, () => {})
  }
}

function addLigandFromSMILES(smiles: string) {
  if (smiles == null || smiles.length === 0) return
  if (smilesValid.value !== true || ligands.value.includes(smiles)) return

  ligands.value.push(smiles)
}

const dockingBoxCubeLock = ref<boolean>(false)

const dockingBoxX = ref<number>(NaN)
const dockingBoxWidth = ref<number>(NaN) // size_x
const dockingBoxY = ref<number>(NaN)
const dockingBoxHeight = ref<number>(NaN) // size_y
const dockingBoxZ = ref<number>(NaN)
const dockingBoxDepth = ref<number>(NaN) // size_z

const dockingBoxLimitation = computed(() =>
  program.value === 'autodock_gpu' ? 23 : 30,
)

const dockingBoxNotReady = computed(() => {
  return (
    isNaN(dockingBoxX.value) ||
    isNaN(dockingBoxY.value) ||
    isNaN(dockingBoxZ.value) ||
    isNaN(dockingBoxWidth.value) ||
    isNaN(dockingBoxHeight.value) ||
    isNaN(dockingBoxDepth.value)
  )
})

watch(dockingBoxLimitation, (limitation) => {
  if (dockingBoxNotReady.value) return

  if (dockingBoxWidth.value > limitation) dockingBoxWidth.value = limitation
  if (dockingBoxHeight.value > limitation) dockingBoxHeight.value = limitation
  if (dockingBoxDepth.value > limitation) dockingBoxDepth.value = limitation

  if (program.value === 'glide') {
    const max = Math.max(
      dockingBoxWidth.value,
      dockingBoxHeight.value,
      dockingBoxDepth.value,
    )

    dockingBoxWidth.value = max
    dockingBoxHeight.value = max
    dockingBoxDepth.value = max

    dockingBoxCubeLock.value = true
  }
})

watch(
  [dockingBoxWidth, dockingBoxHeight, dockingBoxDepth],
  (newWHD, oldPos) => {
    if (dockingBoxNotReady.value) return

    if (dockingBoxCubeLock.value === false) return

    const size = newWHD.filter((v, i) => v !== oldPos[i]).at(0)
    if (size == undefined) return

    dockingBoxWidth.value = size
    dockingBoxHeight.value = size
    dockingBoxDepth.value = size
  },
)

const pose = ref<number>(10) // number of poses
const jobName = ref<string>('') // job name

function tryMakeDockingJob() {
  // TODO validate all inputs

  // @ts-expect-error injected by django template
  const userId = globalThis['_TRK_USERID'] ?? 'called_without_userid'

  const protein = {
    file: new File([], 'protein.pdb'), // TODO
    chain_ids: proteinChains.value, // TODO
  }

  dockingClient.makeJob(
    jobName.value,
    userId,
    program.value,
    protein,
    ligands.value.map((smiles, i) => ({
      name: `i${i.toString().padStart(2, '0')}`,
      smiles,
    })),
    { auto: false },
    {
      center_x: dockingBoxX.value,
      center_y: dockingBoxY.value,
      center_z: dockingBoxZ.value,

      size_x: dockingBoxWidth.value,
      size_y: dockingBoxHeight.value,
      size_z: dockingBoxDepth.value,
    },
    pose.value,
  )
}
</script>

<template>
  <PanelBase title="Docking">
    <PanelSection
      title="MAKE DOCKING"
      :initial="{ open: true, height: 1000 }"
    >
      <form
        class="flex flex-col gap-2 p-2"
        @submit.prevent
      >
        <fieldset class="border-l-2 border-black pl-2 pb-2 hover:bg-white/10">
          <div class="mb-[6px] flex flex-row justify-between items-center">
            <span class="font-bold"> Protein Chain </span>

            <IconButton
              category="codicon"
              name="clear-all"
              preset="default"
              title="Clear Protein Chain"
              @click="proteinChains = []"
            />
          </div>

          <button
            type="button"
            class="w-full bg-purple-800 hover:bg-purple-900 text-white font-bold text-xs py-[3px] mb-2 cursor-pointer"
          >
            Add from Selection
          </button>

          <ul
            v-if="proteinChains.length > 0"
            class="text-sm"
          >
            <li
              v-for="selected of proteinChains"
              :key="selected"
              class="group/row hover:bg-white/10 flex flex-row items-center justify-between"
            >
              <span>
                {{ selected }}
              </span>

              <IconButton
                category="codicon"
                name="trash"
                preset="default"
                class="invisible group-hover/row:visible"
                @click="
                  proteinChains = proteinChains.filter((v) => v !== selected)
                "
              />
            </li>
          </ul>

          <p
            v-else
            class="text-sm text-center italic"
          >
            Nothing selected.
          </p>
        </fieldset>

        <div class="h-0 w-full border-b-[1px] border-white/40"></div>

        <fieldset class="border-l-2 border-black pl-2 pb-2 hover:bg-white/10">
          <div class="mb-[6px] flex flex-row justify-between items-center">
            <span class="font-bold"> Ligand </span>

            <IconButton
              category="codicon"
              name="clear-all"
              preset="default"
              title="Clear Ligand"
              @click="ligands = []"
            />
          </div>

          <div class="mb-1">
            <ChemDraw
              v-show="isChemdrawDisplayed"
              ref="chemdraw"
              class="h-[250px]"
              @smiles="smiles = $event"
            />
          </div>

          <div class="flex flex-row items-center gap-2 mb-1">
            <input
              type="text"
              name="smiles"
              class="w-full bg-white text-base rounded-sm outline-none"
              :class="{
                'border-red-500 border-[2px]': smilesValid === false,
                'border-green-700 border-[2px]': smilesValid === true,
                'border-gray-500 border-[2px]':
                  smilesValid === 'empty' || smilesValid === 'checking',
              }"
              title="Input SMILES directly"
              placeholder=" Input SMILES directly"
              :value="smiles"
              @input="handleSmilesInputDirectly"
              @input.enter.prevent="addLigandFromSMILES(smiles)"
            />
            <ChemdrawLogo
              class="w-6 cursor-pointer"
              @click="isChemdrawDisplayed = !isChemdrawDisplayed"
            />
          </div>

          <div class="flex flex-row justify-between">
            <input
              v-model.number="ph"
              class="w-[calc(100%-4em-1em)]"
              type="range"
              required
              min="0"
              max="14"
              step="0.1"
              list="markers_for_docking_ph"
            />

            <input
              v-model.number="ph"
              class="w-[calc(4em)] text-center bg-white/30 rounded-sm"
              type="number"
              required
              min="0"
              max="14"
              step="0.1"
            />

            <datalist id="markers_for_docking_ph">
              <option
                v-for="i in 14"
                :key="i"
                :value="i"
              ></option>
            </datalist>
          </div>

          <button
            type="button"
            class="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold text-xs py-[3px] mb-[1px] cursor-pointer disabled:hover:cursor-not-allowed disabled:bg-gray-500"
            :disabled="smilesValid !== true || ph < 0 || ph > 14"
            @click="
              dockingClient.adjustSMILES(smiles, ph).then((adjusted) => {
                smiles = adjusted.smiles
                chemdraw?.cddRef?.loadSMILES(adjusted.smiles, () => {})
              })
            "
          >
            Adjust Ligand with pKa
          </button>
          <button
            type="button"
            class="w-full bg-purple-800 hover:bg-purple-900 text-white font-bold text-xs py-[3px] mb-2 cursor-pointer disabled:hover:cursor-not-allowed disabled:bg-gray-500"
            :disabled="smilesValid !== true"
            @click="addLigandFromSMILES(smiles)"
          >
            Add Ligand from Input
          </button>

          <ul
            v-if="ligands.length > 0"
            class="text-sm"
          >
            <li
              v-for="ligand of ligands"
              :key="ligand"
              class="group/row hover:bg-white/10 flex flex-row items-center justify-between"
            >
              <span>
                {{ ligand }}
              </span>

              <IconButton
                category="codicon"
                name="trash"
                preset="default"
                class="invisible group-hover/row:visible"
                @click="ligands = ligands.filter((v) => v !== ligand)"
              />
            </li>
          </ul>

          <p
            v-else
            class="text-sm text-center italic"
          >
            No Ligands
          </p>
        </fieldset>

        <div class="h-0 w-full border-b-[1px] border-white/40"></div>

        <fieldset class="border-l-2 border-black pl-2 pb-2 hover:bg-white/10">
          <div class="font-bold mb-[6px]">Program</div>
          <!-- TODO information for each program -->
          <!-- TODO A: fast but not accurate -->
          <!-- TODO G: slow but accurate -->

          <label class="mr-2">
            <input
              v-model="program"
              required
              type="radio"
              name="program"
              value="autodock_gpu"
            />
            A Dock
          </label>
          <label>
            <input
              v-model="program"
              required
              type="radio"
              name="program"
              value="glide"
            />
            G Dock
          </label>
        </fieldset>

        <div class="h-0 w-full border-b-[1px] border-white/40"></div>

        <fieldset class="border-l-2 border-black pl-2 pb-2 hover:bg-white/10">
          <div class="mb-[6px] flex flex-row justify-between items-center">
            <span class="font-bold"> Docking Box </span>

            <IconButton
              category="codicon"
              name="clear-all"
              preset="default"
              title="Clear Docking Box"
              @click="console.log('clear')"
            />
          </div>

          <button
            type="button"
            class="w-full bg-purple-800 hover:bg-purple-900 text-white font-bold text-xs py-[3px] mb-2 cursor-pointer"
          >
            Extract from Selection
          </button>

          <div class="grid grid-cols-2 gap-x-4 gap-y-2 mb-1">
            <label class="flex items-center justify-between">
              <span class="mr-1">X</span>
              <input
                v-model="dockingBoxX"
                type="number"
                required
                class="bg-white/30 rounded-sm w-[6em] text-right disabled:cursor-not-allowed"
                step="0.001"
                :disabled="dockingBoxNotReady"
              />
            </label>
            <label class="flex items-center justify-between">
              <span class="mr-1">Width</span>
              <input
                v-model="dockingBoxWidth"
                type="number"
                required
                class="bg-white/30 rounded-sm w-[4em] text-right disabled:cursor-not-allowed"
                min="1"
                step="1"
                :max="dockingBoxLimitation"
                :disabled="dockingBoxNotReady"
              />
            </label>
            <label class="flex items-center justify-between">
              <span class="mr-1">Y</span>
              <input
                v-model="dockingBoxY"
                type="number"
                required
                class="bg-white/30 rounded-sm w-[6em] text-right disabled:cursor-not-allowed"
                step="0.001"
                :disabled="dockingBoxNotReady"
              />
            </label>
            <label class="flex items-center justify-between">
              <span class="mr-1">Height</span>
              <input
                v-model="dockingBoxHeight"
                type="number"
                required
                class="bg-white/30 rounded-sm w-[4em] text-right disabled:cursor-not-allowed"
                min="1"
                step="1"
                :max="dockingBoxLimitation"
                :disabled="dockingBoxNotReady"
              />
            </label>
            <label class="flex items-center justify-between">
              <span class="mr-1">Z</span>
              <input
                v-model="dockingBoxZ"
                type="number"
                required
                class="bg-white/30 rounded-sm w-[6em] text-right disabled:cursor-not-allowed"
                step="0.001"
                :disabled="dockingBoxNotReady"
              />
            </label>
            <label class="flex items-center justify-between">
              <span class="mr-1">Depth</span>
              <input
                v-model="dockingBoxDepth"
                type="number"
                required
                class="bg-white/30 rounded-sm w-[4em] text-right disabled:cursor-not-allowed"
                min="1"
                step="1"
                :max="dockingBoxLimitation"
                :disabled="dockingBoxNotReady"
              />
            </label>
          </div>
        </fieldset>

        <fieldset class="border-l-2 border-black pl-2 pb-2 hover:bg-white/10">
          <div class="font-bold mb-[6px]">Pose</div>

          <label class="flex flex-row items-center justify-between">
            <span> Number </span>
            <input
              v-model.number="pose"
              type="number"
              required
              class="bg-white/30 rounded-sm w-[200px] text-right"
              min="1"
              step="1"
            />
          </label>
        </fieldset>

        <fieldset class="border-l-2 border-black pl-2 pb-2 hover:bg-white/10">
          <div class="font-bold mb-[6px]">Job</div>

          <label class="flex flex-row items-center justify-between">
            <span> Name </span>
            <input
              v-model.trim="jobName"
              type="text"
              class="bg-white/30 rounded-sm w-[200px] text-left"
              required
              minlength="1"
            />
          </label>
        </fieldset>

        <button
          type="button"
          class="w-full bg-purple-800 hover:bg-purple-900 text-base text-white font-bold py-[6px] mt-4 cursor-pointer"
          @click="tryMakeDockingJob()"
        >
          Start Docking 💨
        </button>
      </form>
    </PanelSection>

    <PanelSection
      title="My jobs"
      :minHeight="100"
      :initial="{ open: false }"
    >
      Server1: busy (10 tasks in queue)
      <br />
      Server2: idle (0 tasks in queue)
      <br />
      Server3: busy (5 tasks in queue)
    </PanelSection>
  </PanelBase>
</template>
