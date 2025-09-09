<script setup lang="ts">
import { computed, ref, watch, watchEffect } from 'vue'
import { watchDebounced } from '@vueuse/core'
import { useSubscription } from '@vueuse/rxjs'
import { IconButton, PanelSection } from '@vrn-vora-front/components-base'
import { dockingClient } from '../../clients/DockingClient'
import DockingLigandFieldset from './DockingLigandFieldset.vue'
import type { LigandForDocking } from './types'
import { useVoraMolstar } from '../../stores/VoraMolstar'
import { computedObservable } from '../../utils/rxjs'

const vm$ = useVoraMolstar()

const proteinChainOptions = computedObservable(
  vm$.vm!.managers.structure.changed,
  () =>
    vm$.vm!.managers.structure.entries.flatMap((entry) =>
      entry.chains.map((chain) => ({
        id: entry.data.ref + '____' + chain,
        label: `${entry.data.cell?.obj?.label ?? ''} - Chain ${chain}`,
        entry: entry,
        chain: chain,
      })),
    ),
)

const proteinChains = ref<{ id: string; entryRef: string; chain: string }[]>([])
useSubscription(
  vm$.vm!.managers.structure.changed.subscribe(() => {
    proteinChains.value = proteinChains.value.filter((pc) =>
      vm$.vm!.managers.structure.entries.some(
        (e) => e.data.ref === pc.entryRef && e.chains.includes(pc.chain),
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

    const entry = vm$.vm!.managers.structure.entries.find(
      (e) => e.data.ref === entryRef,
    )
    if (entry === undefined) return

    if (proteinChains.value.some((pc) => pc.entryRef !== entryRef)) {
      // TODO alert system
      alert('Chains from different entry cannot be added together.')
      return
    }

    if (proteinChains.value.some((pc) => pc.chain === chain)) {
      // TODO alert system
      alert('Chain already added.')
      return
    }

    proteinChains.value.push({ id: optionValue, entryRef, chain })
  }
}

function extractProteinChainFromSelection() {
  const vm = vm$.vm!

  const result = vm!.managers.structure.entries
    .flatMap((entry) =>
      entry.protein.chains
        .values()
        .map((chain) => ({ entry, chain }))
        .toArray(),
    )
    .filter(({ chain }) =>
      vm.managers.interaction.hasSelection(chain.component),
    )

  // Cond1: if chains are from different entries, alert and return
  if (Map.groupBy(result, (r) => r.entry.data.ref).size > 1) {
    // TODO alert system
    alert('Chains from different entry cannot be added together.')
    return
  }

  // Cond2: before + current chains has different entries, alert and return
  if (
    new Set([
      ...proteinChains.value.map((pc) => pc.entryRef),
      ...result.map((r) => r.entry.data.ref),
    ]).size > 1
  ) {
    // TODO alert system
    alert('Chains from different entry cannot be added together.')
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

const ligands = ref<LigandForDocking[]>([
  // {
  //   name: 'i001',
  //   smiles:
  //     'COC1=CC2=C(OC3=CC=C(NC(C4(C(NC5=CC=C(F)C=C5)=O)CC4)=O)C=C3)C=CN=C2C=C1OC',
  //   ph: 6.8,
  //   pkaAdjust: true,
  // },
  // {
  //   name: 'i002',
  //   smiles:
  //     'NC1=NC=CC=C1C2=NC(C=CC(C3=NC=C(F)C=C3)=N4)=C4N2C5=CC=C(CN6CCC(NC7=CC=NC(C#N)=N7)CC6)C=C5',
  //   ph: 7,
  //   pkaAdjust: false,
  // },
])
const smiles = ref('')
const smilesValid = ref<boolean | 'empty' | 'checking'>('empty')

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

const program = ref<'autodock_gpu' | 'glide'>('autodock_gpu')
const dockingBoxCubeLock = ref<boolean>(false)
watchEffect(() => {
  if (program.value === 'glide') dockingBoxCubeLock.value = true
})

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

  // check name duplicated

  // @ts-expect-error injected by django template
  const userId = globalThis['_TRK_USERID'] ?? 'called_without_userid'

  const protein = {
    file: new File([], 'protein.pdb'), // TODO
    chain_ids: proteinChains.value.map((pc) => pc.chain),
  }

  dockingClient.makeJob(
    jobName.value,
    userId,
    program.value,
    protein,
    ligands.value.map((ligand) => ({
      name: ligand.name,
      smiles: ligand.smiles,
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
  <PanelSection
    title="MAKE DOCKING"
    :initial="{ open: true, height: 1000 }"
  >
    <form
      class="flex flex-col gap-2 p-2 w-full"
      @submit.prevent
    >
      <fieldset class="border-l-2 border-black pl-2 pb-2 hover:bg-white/10">
        <div class="mb-[6px] flex flex-row justify-between items-center">
          <span class="font-bold flex flex-row items-center gap-2">
            <span> Protein Chain </span>
            <span class="font-bold text-[12px] px-1 rounded-xl bg-white/50">{{
              proteinChains.length
            }}</span>
          </span>

          <IconButton
            category="codicon"
            name="clear-all"
            preset="default"
            title="Clear Protein Chain"
            @click="proteinChains = []"
          />
        </div>

        <select
          class="bg-white/30 rounded-sm w-full text-left text-sm"
          @input="onInputProteinChainBySelector"
        >
          <option
            value="placeholder"
            selected
            disabled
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

        <button
          type="button"
          class="w-full bg-purple-800 hover:bg-purple-900 text-white font-bold text-xs py-[3px] mb-2 cursor-pointer"
          @click="extractProteinChainFromSelection"
        >
          Add from Selection
        </button>

        <ul
          v-if="proteinChains.length > 0"
          class="text-sm"
        >
          <li
            v-for="proteinChain of proteinChains
              .map((pc) => proteinChainOptions.find((pco) => pco.id === pc.id))
              .filter(Boolean)"
            :key="proteinChain!.id"
            class="group/row hover:bg-white/10 flex flex-row items-center justify-between"
            @mouseenter="
              vm$.vm?.managers.interaction.highlightOnly(
                proteinChain!.entry.protein.chains.get(proteinChain!.chain)!
                  .component,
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
          class="text-sm text-center italic"
        >
          Nothing selected.
        </p>
      </fieldset>

      <div class="h-0 w-full border-b-[1px] border-white/40"></div>

      <DockingLigandFieldset
        :ligands="ligands"
        @addligand="(ligand) => ligands.push(ligand)"
        @updateligand="
          (originalSmiles, ligand) => {
            const index = ligands.findIndex((v) => v.smiles === originalSmiles)
            if (index !== -1) ligands[index] = ligand
          }
        "
        @removeligand="ligands = ligands.filter((v) => v.smiles !== $event)"
        @clear="ligands = []"
      />

      <div class="h-0 w-full border-b-[1px] border-white/40"></div>

      <fieldset
        class="border-l-2 border-black pl-2 pb-2 hover:bg-white/10 text-sm"
      >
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

        <p class="text-xs mt-2 text-black/60">
          <template v-if="program === 'autodock_gpu'">
            A Dock performs calculations at a high speed. Each edge of the
            docking box is recommended to be <strong>23Å or less</strong>,
            and<strong> the edges can vary in size</strong>.
          </template>

          <template v-else-if="program === 'glide'">
            G Dock is slower but conducts more accurate calculations. Each edge
            of the docking box is recommended to be
            <strong> 30Å or less </strong>, and
            <strong> all edges must be of equal size</strong>.
          </template>
        </p>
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
            @click="console.debug('TODO clear')"
          />
        </div>

        <button
          type="button"
          class="w-full bg-purple-800 hover:bg-purple-900 text-white font-bold text-xs py-[3px] mb-2 cursor-pointer"
        >
          Extract from Selection
        </button>

        <div class="text-sm text-gray-900 mb-1">Position</div>
        <div
          class="flex flex-row justify-between flex-nowrap gap-1 mb-2.5 text-sm"
        >
          <label class="flex items-center justify-between">
            <span class="mr-1">X</span>
            <input
              v-model="dockingBoxX"
              class="bg-white/30 rounded-sm w-full text-right user-invalid:bg-orange-400 disabled:cursor-not-allowed"
              type="number"
              required
              pattern="^-?\d+(\.\d{1,3})?$"
              step="0.01"
              :disabled="dockingBoxNotReady"
            />
          </label>
          <label class="flex items-center justify-between">
            <span class="mr-1">Y</span>
            <input
              v-model="dockingBoxY"
              class="bg-white/30 rounded-sm w-full text-right user-invalid:bg-orange-400 disabled:cursor-not-allowed"
              type="number"
              required
              pattern="^-?\d+(\.\d{1,3})?$"
              step="0.01"
              :disabled="dockingBoxNotReady"
            />
          </label>
          <label class="flex items-center justify-between">
            <span class="mr-1">Z</span>
            <input
              v-model="dockingBoxZ"
              class="bg-white/30 rounded-sm w-full text-right user-invalid:bg-orange-400 disabled:cursor-not-allowed"
              type="number"
              required
              pattern="^-?\d+(\.\d{1,3})?$"
              step="0.01"
              :disabled="dockingBoxNotReady"
            />
          </label>
        </div>

        <div class="flex flex-row justify-between">
          <span class="text-sm text-gray-900 mb-1"> Size </span>
          <IconButton
            category="mdi"
            :name="dockingBoxCubeLock ? 'link-variant' : 'link-variant-off'"
            preset="default"
            title="Lock Docking Box Edge Sizes"
            :disabled="program === 'glide'"
            @click="dockingBoxCubeLock = !dockingBoxCubeLock"
          />
        </div>
        <div
          class="flex flex-row justify-between flex-nowrap gap-1 mb-1 text-sm"
        >
          <label class="flex items-center justify-between">
            <span
              class="mr-1"
              title="Width (Å)"
              >W
            </span>
            <input
              v-model="dockingBoxWidth"
              type="number"
              required
              class="bg-white/30 rounded-sm w-full text-right disabled:cursor-not-allowed"
              min="1"
              step="1"
              :disabled="dockingBoxNotReady"
            />
          </label>
          <label class="flex items-center justify-between">
            <span
              class="mr-1"
              title="Height (Å)"
              >H</span
            >
            <input
              v-model="dockingBoxHeight"
              type="number"
              required
              class="bg-white/30 rounded-sm w-full text-right disabled:cursor-not-allowed"
              min="1"
              step="1"
              :disabled="dockingBoxNotReady"
            />
          </label>
          <label class="flex items-center justify-between">
            <span
              class="mr-1"
              title="Depth (Å)"
              >D</span
            >
            <input
              v-model="dockingBoxDepth"
              type="number"
              required
              class="bg-white/30 rounded-sm w-full text-right disabled:cursor-not-allowed"
              min="1"
              step="1"
              :disabled="dockingBoxNotReady"
            />
          </label>
        </div>
      </fieldset>

      <div class="h-0 w-full border-b-[1px] border-white/40"></div>

      <fieldset
        class="border-l-2 border-black pl-2 pb-2 hover:bg-white/10 text-sm"
      >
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

      <div class="h-0 w-full border-b-[1px] border-white/40"></div>

      <fieldset
        class="border-l-2 border-black pl-2 pb-2 hover:bg-white/10 text-sm"
      >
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
        class="w-full bg-purple-800 hover:bg-purple-900 text-base text-white font-bold py-[6px] mt-1 cursor-pointer"
        @click="tryMakeDockingJob"
      >
        Start Docking 💨
      </button>
    </form>
  </PanelSection>
</template>
