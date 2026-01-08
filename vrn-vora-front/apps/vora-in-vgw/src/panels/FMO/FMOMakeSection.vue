<script setup lang="ts">
import { computed, ref, toRaw } from 'vue'
import {
  IconButton,
  IconifyIcon,
  PanelSection,
} from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../../voramolstar/store'
import { useSubject, useSubscription } from '@vueuse/rxjs'
import { useUser } from '../../user/store'
import { useNotificationStore } from '../../notification/store'
import { computedObservable } from '../../utils/composable/rxjs'
import type { StateObjectSelector } from 'molstar/lib/mol-state'

const vm$ = useVoraMolstar()
const vm = vm$.vm!

const anySelection = useSubject(vm.managers.interaction.anySelection)

const user = useUser()
const noti$ = useNotificationStore()

const mode = ref<'complex' | 'seperate'>('complex')

const proteinChainOptions = computedObservable(
  vm.managers.structure.changed,
  () =>
    vm.managers.structure.entriesIsPdbOrCif.flatMap((entry) =>
      entry.firstModel.chains.map((chain) => ({
        id: entry.data.ref + '____' + chain,
        label: `${entry.data.cell?.obj?.label ?? ''} - Chain ${chain}`,
        entry: entry,
        chain: chain,
      })),
    ),
)

const proteinChains = ref<{ id: string; entryRef: string; chain: string }[]>([])
useSubscription(
  vm.managers.structure.changed.subscribe(() => {
    proteinChains.value = proteinChains.value.filter((pc) =>
      vm.managers.structure.entriesIsPdbOrCif.some(
        (e) =>
          e.data.ref === pc.entryRef && e.firstModel.chains.includes(pc.chain),
      ),
    )
  }),
)

function onInputProteinChainBySelector(event: Event) {
  const select = event.target as HTMLSelectElement
  const optionValue = select.value

  select.value = 'placeholder'

  if (optionValue.includes('____')) {
    const [entryRef, chain] = optionValue.split('____')
    if (entryRef === undefined || chain === undefined) return

    const entry = vm.managers.structure.entriesIsPdbOrCif.find(
      (e) => e.data.ref === entryRef,
    )
    if (entry === undefined) return

    if (proteinChains.value.some((pc) => pc.entryRef !== entryRef)) {
      noti$.push({
        type: 'error',
        service: 'fmo',
        title: 'Chains from different entry cannot be added together.',
      })
      return
    }

    if (proteinChains.value.some((pc) => pc.chain === chain)) {
      noti$.push({
        type: 'error',
        service: 'fmo',
        title: 'Chain already added.',
      })
      return
    }

    proteinChains.value.push({ id: optionValue, entryRef, chain })
  }
}

function extractProteinChainFromSelection() {
  const result = vm!.managers.structure.entriesIsPdbOrCif
    .flatMap((entry) =>
      entry.firstModel.protein.chains
        .values()
        .map((chain) => ({ entry, chain }))
        .toArray(),
    )
    .filter(({ chain }) => chain.selection.state !== 'none')

  // Cond1: if chains are from different entries, alert and return
  if (Map.groupBy(result, (r) => r.entry.data.ref).size > 1) {
    noti$.push({
      type: 'error',
      service: 'fmo',
      title: 'Chains from different entry cannot be added together.',
    })
    return
  }

  // Cond2: before + current chains has different entries, alert and return
  if (
    new Set([
      ...proteinChains.value.map((pc) => pc.entryRef),
      ...result.map((r) => r.entry.data.ref),
    ]).size > 1
  ) {
    noti$.push({
      type: 'error',
      service: 'fmo',
      title: 'Chains from different entry cannot be added together.',
    })
    return
  }

  result
    .filter((r) =>
      proteinChains.value.every((pc) => pc.chain !== r.chain.chain),
    )
    .map((r) => ({
      id: r.entry.data.ref + '____' + r.chain.chain,
      entryRef: r.entry.data.ref,
      chain: r.chain.chain,
    }))
    .forEach((pc) => proteinChains.value.push(pc))

  vm.managers.interaction.clearSelections()
}

const ligandOptions = computed(() => {
  return vm$.models.flatMap((m) => {
    return m.ligand.chains
      .values()
      .flatMap((chain) => chain.residues.values().toArray())
      .map((residue) => ({
        id: residue.component.ref,
        label: `${m.entry.label} - ${residue.residue.chain} ${residue.residue.labelCompId} ${residue.residue.authSeqId}`,
        entry: m.entry,
        residue: residue,
      }))
      .toArray()
  })
})

function onInputLigandResidueBySelector(event: Event) {
  const select = event.target as HTMLSelectElement
  const optionValue = select.value

  select.value = 'placeholder'

  const option = ligandOptions.value.find((option) => option.id === optionValue)
  if (option == null) return
  if (ligands.value.some((l) => l.id === option.id)) {
    noti$.push({
      type: 'error',
      service: 'fmo',
      title: 'Ligand already added.',
    })
    return
  }

  ligands.value.push(option)
}

function extractLigandResidueFromSelection() {
  const residues = vm$.models.flatMap((m) =>
    m.ligand.chains
      .values()
      .flatMap((chain) => chain.residues)
      .toArray(),
  )

  residues
    // selected check
    .filter((r) => r.selection.state !== 'none')
    // duplicate check
    .filter((r) => ligands.value.every((l) => l.id !== r.component.ref))
    // add to ligands
    .forEach((residue) => {
      const option = ligandOptions.value.find(
        (option) => option.id === residue.component.ref,
      )
      if (option != null) {
        ligands.value.push(option)
      }
    })
}

const ligands = ref<(typeof ligandOptions.value)[number][]>([])

const method = ref<'mp2' | 'dftb'>('mp2')
const truncation = ref<number>(4.5)
const includedWater = ref<number>(0.0)

const jobName = ref<string>('')
const jobNameAutoSuggest = computed(() => {
  if (user.id == null || user.id === '') return ''
  // if (proteinChains.value.length === 0) return ''

  // TODO : improve entry label extraction

  return `${'not implemented'}`
})

const isReadyToMakeFMOCalc = computed<string | boolean>(() => {
  // TODO : implement validation logic
  return false
})

function tryMakeFMOCalculation() {
  // TODO : implement FMO job submission logic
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

      <h2 class="font-bold text-base mt-3">Input</h2>
      <fieldset class="border-l-2 border-black pl-2 pb-1 hover:bg-white/10">
        <div class="mb-[6px] flex flex-row justify-between items-center">
          <span class="font-bold flex flex-row items-center gap-2">
            <span class="text-sm"> Protein Chain </span>
            <span class="font-bold text-xs px-1 rounded-xl bg-white/50">{{
              proteinChains.length
            }}</span>
          </span>

          <IconButton
            category="fluent"
            name="arrow-reset-24-filled"
            preset="default"
            title="Reset Protein Chain"
            @click="proteinChains = []"
          />
        </div>

        <button
          type="button"
          class="bg-purple-800 hove r:bg-purple-900 text-white font-bold px-1 py-1 mb-1.5 cursor-pointer disabled:cursor-not-allowed disabled:bg-black/50"
          title="Extract a protein chain from selections"
          :disabled="!anySelection"
          @click="extractProteinChainFromSelection"
        >
          <IconifyIcon
            collection="fluent"
            name="eyedropper-16-filled"
            class="inline"
          />
          Extract
        </button>

        <select
          class="bg-white rounded-sm w-full text-left mb-1.5"
          @input="onInputProteinChainBySelector"
        >
          <option
            value="placeholder"
            selected
            disabled
            class="bg-gray-600 text-white"
          >
            Select chain to add
          </option>
          <option
            v-for="option of proteinChainOptions"
            :key="option.label"
            :value="option.id"
          >
            {{ option.label }}
          </option>
        </select>

        <ul v-if="proteinChains.length > 0">
          <li
            v-for="proteinChain of proteinChains
              .map((pc) => proteinChainOptions.find((pco) => pco.id === pc.id))
              .filter(Boolean)"
            :key="proteinChain!.id"
            class="group/row hover:bg-white/10 flex flex-row items-center justify-between"
            @mouseenter="
              vm$.vm?.managers.interaction.highlightOnly(
                proteinChain!.entry.firstModel.protein.chains.get(
                  proteinChain!.chain,
                )!.component,
              )
            "
            @mouseleave="vm$.vm?.managers.interaction.clearHighlights()"
          >
            <span>
              {{ proteinChain!.label }}
            </span>

            <IconButton
              category="codicon"
              name="trash"
              preset="default"
              class="invisible group-hover/row:visible"
              @click="
                proteinChains = proteinChains.filter(
                  (pc) => pc.id !== proteinChain!.id,
                )
              "
            />
          </li>
        </ul>

        <p
          v-else
          class="text-center italic"
        >
          Nothing selected.
        </p>
      </fieldset>

      <div class="h-0 w-full border-b border-white/40"></div>

      <fieldset class="border-l-2 border-black pl-2 pb-1 hover:bg-white/10">
        <div class="mb-[6px] flex flex-row justify-between items-center">
          <span class="font-bold flex flex-row items-center gap-2">
            <span class="text-sm"> Ligand </span>
            <span class="font-bold text-xs px-1 rounded-xl bg-white/50">{{
              ligands.length
            }}</span>
          </span>

          <IconButton
            category="fluent"
            name="arrow-reset-24-filled"
            preset="default"
            title="Reset Protein Chain"
            @click="ligands = []"
          />
        </div>

        <button
          type="button"
          class="bg-purple-800 hove r:bg-purple-900 text-white font-bold px-1 py-1 mb-1.5 cursor-pointer disabled:cursor-not-allowed disabled:bg-black/50"
          title="Extract a protein chain from selections"
          :disabled="!anySelection"
          @click="extractLigandResidueFromSelection"
        >
          <IconifyIcon
            collection="fluent"
            name="eyedropper-16-filled"
            class="inline"
          />
          Extract
        </button>

        <select
          class="bg-white rounded-sm w-full text-left mb-1.5"
          @input="onInputLigandResidueBySelector"
        >
          <option
            value="placeholder"
            selected
            disabled
            class="bg-gray-600 text-white"
          >
            Select ligand to add
          </option>
          <option
            v-for="option of ligandOptions"
            :key="option.id"
            :value="option.id"
          >
            {{ option.label }}
          </option>
        </select>

        <ul v-if="ligands.length > 0">
          <li
            v-for="ligand of ligands"
            :key="ligand.id"
            class="group/row hover:bg-white/10 flex flex-row items-center justify-between"
            @mouseenter="
              vm.managers.interaction.highlightOnly(
                // highlightOnly method cannot accept (vue)Proxy version of StateObjectSelector.
                toRaw(ligand.residue.component) as StateObjectSelector,
              )
            "
            @mouseleave="vm.managers.interaction.clearHighlights()"
          >
            <span>
              {{ ligand.label }}
            </span>

            <IconButton
              category="codicon"
              name="trash"
              preset="default"
              class="invisible group-hover/row:visible"
              @click="ligands = ligands.filter((l) => l.id !== ligand!.id)"
            />
          </li>
        </ul>

        <p
          v-else
          class="text-center italic"
        >
          Nothing selected.
        </p>
      </fieldset>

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
              value="mp2"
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
              value="dftb"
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
