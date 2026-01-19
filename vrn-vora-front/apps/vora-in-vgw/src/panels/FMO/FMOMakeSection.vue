<script setup lang="ts">
import { computed, ref, shallowRef } from 'vue'
import { IconifyIcon, PanelSection } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../../voramolstar/store'
import { useUser } from '../../user/store'
import type {
  VoraModel,
  VoraStructureEntry,
} from '@vrn-vora-front/components-molstar'
import FMOInputFieldsets from './FMOInputFieldsets.vue'
import { format } from 'date-fns'
import { useNotificationStore } from '../../notification/store'
import voraClient from '../../clients/VORAClient'

const vm$ = useVoraMolstar()
const vm = vm$.vm!

const noti$ = useNotificationStore()

const user = useUser()

export type Mode = 'complex' | 'seperate'
const mode = ref<Mode>('complex')

export type ComplexInput = {
  entries: VoraStructureEntry[]
}
const complexInput = shallowRef<ComplexInput>({
  entries: [],
})

export type SeperateInput = {
  entries: VoraStructureEntry[]
  ligands: VoraModel[]
}
const seperateInput = shallowRef<SeperateInput>({
  entries: [],
  ligands: [],
})

const method = ref<'MP2' | 'DFTB'>('MP2')
const truncation = ref<number>(4.5)
const includedWater = ref<number>(0.0)

const jobName = ref<string>('')
const jobNameAutoSuggest = computed(() => {
  if (user.id == null || user.id === '') return ''

  if (mode.value === 'complex' && complexInput.value.entries.length === 1) {
    const entryLabel = complexInput.value.entries[0]!.label
    return `${format(new Date(), 'yyMMdd')}_${user.localPart}_comp_${entryLabel}`
  } else if (
    mode.value === 'seperate' &&
    seperateInput.value.entries.length === 1 &&
    seperateInput.value.ligands.length > 0
  ) {
    const entryLabel = seperateInput.value.entries[0]?.label
    const sdfCounts =
      seperateInput.value.ligands.length === 1
        ? '1lig'
        : `${seperateInput.value.ligands.length}ligs`
    return `${format(new Date(), 'yyMMdd')}_${user.localPart}_sep_${entryLabel}_${sdfCounts}`
  }

  return ''
})

const isReadyToMakeFMOCalc = computed<string | boolean>(() => {
  if (truncation.value == null) {
    return 'Truncation value is required.'
  }
  if (includedWater.value == null) {
    return 'Included water value is required.'
  }

  if (jobName.value.trim() === '' && jobNameAutoSuggest.value.trim() === '') {
    return 'Job name is required.'
  }

  if (mode.value === 'complex') {
    if (complexInput.value.entries.length !== 1) {
      return 'Exactly one entry is required for complex mode.'
    }
  } else if (mode.value === 'seperate') {
    if (seperateInput.value.entries.length !== 1) {
      return 'Exactly one entry is required for seperate mode.'
    }
    if (seperateInput.value.ligands.length === 0) {
      return 'At least one ligand is required for seperate mode.'
    }
  }

  return true
})

async function tryMakeFMOCalculation() {
  if (typeof isReadyToMakeFMOCalc.value === 'string') {
    noti$.push({
      type: 'error',
      service: 'fmo',
      title: isReadyToMakeFMOCalc.value,
    })
    return
  }

  if (mode.value === 'complex') {
    // TODO
    const response = await voraClient.makeFMOJob({
      mode: 'complex',
      // TODO - get actual file
      pdb_file: new File([], 'placeholder.pdb'), // Placeholder
      method: method.value,
      truncation: truncation.value,
      water: includedWater.value,
      jobName: jobName.value.trim() || jobNameAutoSuggest.value,
    })
  } else if (mode.value === 'seperate') {
    // TODO
    const response = await voraClient.makeFMOJob({
      mode: 'seperate',
      // TODO - get actual file
      pdb_file: new File([], 'placeholder.pdb'), // Placeholder
      sdf_file: new File([], 'placeholder.sdf'), // Placeholder
      method: method.value,
      truncation: truncation.value,
      water: includedWater.value,
      jobName: jobName.value.trim() || jobNameAutoSuggest.value,
    })
  }
}
</script>

<template>
  <PanelSection
    title="make fmo"
    :initial="{ open: true, height: 1000 }"
  >
    <form
      class="flex flex-col gap-0.5 p-2 pb-8 w-full text-xs"
      @submit.prevent
    >
      <h2 class="font-bold text-base">Mode</h2>

      <fieldset class="border-l-2 border-black pl-2 hover:bg-white/10">
        <label class="mr-2 inline-flex flex-row items-center gap-1">
          <input
            v-model="mode"
            required
            type="radio"
            name="mode"
            value="complex"
          />
          Complex
        </label>
        <label class="inline-flex flex-row items-center gap-1">
          <input
            v-model="mode"
            required
            type="radio"
            name="mode"
            value="seperate"
          />
          Seperate
        </label>
      </fieldset>

      <FMOInputFieldsets
        v-model:complexInput="complexInput"
        v-model:seperateInput="seperateInput"
        :mode="mode"
      />

      <h2 class="font-bold text-base mt-3">Parameter</h2>

      <fieldset class="border-l-2 border-black pl-2 hover:bg-white/10 pb-1">
        <div class="font-bold text-sm mb-[6px]">Method</div>
        <div>
          <label class="mr-2 inline-flex flex-row items-center gap-1">
            <input
              v-model="method"
              required
              type="radio"
              name="method"
              value="MP2"
            />
            MP2
            <span
              class="text-base"
              title="Accurate 🎯"
            >
              <IconifyIcon
                collection="fluent"
                name="info-32-regular"
              />
            </span>
          </label>
          <label class="inline-flex flex-row items-center gap-1">
            <input
              v-model="method"
              required
              type="radio"
              name="method"
              value="DFTB"
            />
            DFTB
            <span
              class="text-base"
              title="Fast ⚡"
            >
              <IconifyIcon
                collection="fluent"
                name="info-32-regular"
              />
            </span>
          </label>
        </div>
      </fieldset>

      <div class="h-0 w-full border-b border-white/40"></div>

      <fieldset class="border-l-2 border-black pl-2 hover:bg-white/10 pb-1">
        <div
          class="flex flex-row items-center gap-1 font-bold text-sm mb-[6px]"
        >
          <span>Truncation</span>
          <span
            class="text-base"
            title="The FMO system was truncated to include only binding-site residues within X Å of the ligand."
          >
            <IconifyIcon
              collection="fluent"
              name="info-32-regular"
            />
          </span>
        </div>

        <label class="flex items-center gap-1">
          <input
            v-model="truncation"
            class="bg-white rounded-sm w-[10ch] text-right gap-to-spin user-invalid:bg-orange-400 disabled:cursor-not-allowed"
            title="Wheel to change the value"
            type="number"
            required
            pattern="^-?\d+(\.\d{1,3})?$"
            step="0.001"
            @wheel.prevent="
              truncation = parseFloat(
                (truncation + ($event.deltaY > 0 ? -0.1 : 0.1)).toFixed(3),
              )
            "
          />
          Å
        </label>
      </fieldset>

      <div class="h-0 w-full border-b border-white/40"></div>

      <fieldset class="border-l-2 border-black pl-2 hover:bg-white/10 pb-1">
        <div
          class="flex flex-row items-center gap-1 font-bold text-sm mb-[6px]"
        >
          <span> Included water </span>
          <span
            class="text-base"
            title="Explicit water molecules within X Å of the ligand were also included."
          >
            <IconifyIcon
              collection="fluent"
              name="info-32-regular"
            />
          </span>
        </div>

        <label class="flex items-center gap-1">
          <input
            v-model="includedWater"
            class="bg-white rounded-sm w-[10ch] text-right gap-to-spin user-invalid:bg-orange-400 disabled:cursor-not-allowed"
            title="Wheel to change the value"
            type="number"
            required
            pattern="^-?\d+(\.\d{1,3})?$"
            step="0.001"
            @wheel.prevent="
              includedWater = parseFloat(
                (includedWater + ($event.deltaY > 0 ? -0.1 : 0.1)).toFixed(3),
              )
            "
          />
          Å
        </label>
      </fieldset>

      <h2 class="font-bold text-base mt-3">Job</h2>
      <!-- <div class="h-0 w-full border-b-[1px] border-white/40"></div> -->

      <fieldset class="border-l-2 border-black pl-2 hover:bg-white/10">
        <!-- <div class="font-bold mb-[6px]">Job</div> -->

        <label class="flex flex-row items-center justify-between pt-[6px]">
          <span class="mr-3"> Name </span>
          <input
            v-model.trim="jobName"
            type="text"
            class="bg-white rounded-sm w-full text-left pl-2"
            required
            :placeholder="jobNameAutoSuggest"
            minlength="1"
          />
        </label>
      </fieldset>

      <button
        type="button"
        class="w-full bg-purple-800 hover:bg-purple-900 text-base text-white font-bold py-[6px] mt-5 cursor-pointer disabled:cursor-not-allowed disabled:bg-black/50"
        :disabled="isReadyToMakeFMOCalc !== true"
        :title="
          typeof isReadyToMakeFMOCalc === 'string'
            ? isReadyToMakeFMOCalc
            : undefined
        "
        @click="tryMakeFMOCalculation"
      >
        Start FMO Calculation 💨
      </button>
    </form>
  </PanelSection>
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
