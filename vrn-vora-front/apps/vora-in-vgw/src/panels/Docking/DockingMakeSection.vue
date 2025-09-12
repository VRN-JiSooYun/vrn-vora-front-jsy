<script setup lang="ts">
import { ref, watch, watchEffect } from 'vue'
import { watchDebounced } from '@vueuse/core'
import { useSubscription } from '@vueuse/rxjs'
import { IconButton, PanelSection } from '@vrn-vora-front/components-base'
import { dockingClient } from '../../clients/DockingClient'
import DockingLigandFieldset from './DockingLigandFieldset.vue'
import type { LigandForDocking } from './types'
import { useVoraMolstar } from '../../stores/VoraMolstar'
import { computedObservable } from '../../utils/rxjs'
import { OrderedSet } from 'molstar/lib/mol-data/int'

const vm$ = useVoraMolstar()
const vm = vm$.vm!

const proteinChainOptions = computedObservable(
  vm.managers.structure.changed,
  () =>
    vm.managers.structure.entries.flatMap((entry) =>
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
  vm.managers.structure.changed.subscribe(() => {
    proteinChains.value = proteinChains.value.filter((pc) =>
      vm.managers.structure.entries.some(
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

    const entry = vm.managers.structure.entries.find(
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
  smilesValid.value = newSmiles === '' ? 'empty' : 'checking'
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
let cageRepr: ReturnType<typeof vm.managers.shape.createDockingCage> | null =
  null
const dockingBoxCubeLock = ref<boolean>(false)
watchEffect(() => {
  if (program.value === 'glide') dockingBoxCubeLock.value = true
})

const dockingBoxX = ref<number>(0)
/**
 * size_x
 */
const dockingBoxWidth = ref<number>(0)
const dockingBoxY = ref<number>(0)
/**
 * size_y
 */
const dockingBoxHeight = ref<number>(0)
const dockingBoxZ = ref<number>(0)

/**
 * size_z
 */
const dockingBoxDepth = ref<number>(0)

function clearDockingBox() {
  dockingBoxX.value = 0
  dockingBoxY.value = 0
  dockingBoxZ.value = 0

  dockingBoxWidth.value = 0
  dockingBoxHeight.value = 0
  dockingBoxDepth.value = 0
}

function extractDockingBoxFromtSelection() {
  if (vm.plugin.managers.structure.selection.elementCount() === 0) {
    alert('No selection found.')
    return
  }

  vm.managers.shape.remove(cageRepr)

  const positions = vm$
    .vm!.plugin.managers.structure.selection.entries.values()
    .flatMap((entry) => {
      const model = entry.structure?.model
      if (model == null) return []

      return entry.selection.elements.flatMap(({ unit, indices }) => {
        return OrderedSet.toArray(indices)
          .map((i) => unit.elements[i]!)
          .map((eIdxs) => {
            const { x, y, z } = model.atomicConformation
            return { x: x[eIdxs]!, y: y[eIdxs]!, z: z[eIdxs]! }
          })
      })
    })
    .toArray()

  const meanX = positions.reduce((sum, p) => sum + p.x, 0) / positions.length
  const meanY = positions.reduce((sum, p) => sum + p.y, 0) / positions.length
  const meanZ = positions.reduce((sum, p) => sum + p.z, 0) / positions.length

  const size = program.value === 'autodock_gpu' ? 23 : 30

  dockingBoxX.value = parseFloat((meanX - size / 2).toFixed(3))
  dockingBoxY.value = parseFloat((meanY - size / 2).toFixed(3))
  dockingBoxZ.value = parseFloat((meanZ - size / 2).toFixed(3))

  dockingBoxWidth.value = size
  dockingBoxHeight.value = size
  dockingBoxDepth.value = size

  vm.managers.interaction.clearSelections()
}

watchDebounced(
  [
    dockingBoxX,
    dockingBoxY,
    dockingBoxZ,
    dockingBoxWidth,
    dockingBoxHeight,
    dockingBoxDepth,
  ],
  () => {
    const x = dockingBoxX.value,
      y = dockingBoxY.value,
      z = dockingBoxZ.value,
      w = dockingBoxWidth.value,
      h = dockingBoxHeight.value,
      d = dockingBoxDepth.value

    vm.managers.shape.remove(cageRepr)

    if (w >= 1 && h >= 1 && d >= 1) {
      cageRepr = vm.managers.shape.createDockingCage(
        [x, y, z],
        [x + w, y + h, z + d],
      )
    }
  },
  { debounce: 10 },
)

watch(
  [dockingBoxCubeLock, dockingBoxWidth, dockingBoxHeight, dockingBoxDepth],
  ([lock, ...newWHD], [beforeLock, ...oldWHD]) => {
    if (lock === false) return

    if (lock !== beforeLock) {
      const small = Math.min(...newWHD)
      dockingBoxWidth.value = small
      dockingBoxHeight.value = small
      dockingBoxDepth.value = small
    } else {
      const changed = newWHD.filter((v, i) => v !== oldWHD[i]).at(0)
      if (changed == undefined) return
      dockingBoxWidth.value = changed
      dockingBoxHeight.value = changed
      dockingBoxDepth.value = changed
    }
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
            @click="clearDockingBox"
          />
        </div>

        <button
          type="button"
          class="w-full bg-purple-800 hover:bg-purple-900 text-white font-bold text-xs py-[3px] mb-2 cursor-pointer"
          @click="extractDockingBoxFromtSelection"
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
              title="Wheel to change the value"
              type="number"
              required
              pattern="^-?\d+(\.\d{1,3})?$"
              step="0.001"
              @wheel.prevent="
                dockingBoxX = parseFloat(
                  (dockingBoxX + ($event.deltaY > 0 ? -0.1 : 0.1)).toFixed(3),
                )
              "
            />
          </label>
          <label class="flex items-center justify-between">
            <span class="mr-1">Y</span>
            <input
              v-model="dockingBoxY"
              class="bg-white/30 rounded-sm w-full text-right user-invalid:bg-orange-400 disabled:cursor-not-allowed"
              title="Wheel to change the value"
              type="number"
              required
              pattern="^-?\d+(\.\d{1,3})?$"
              step="0.001"
              @wheel.prevent="
                dockingBoxY = parseFloat(
                  (dockingBoxY + ($event.deltaY > 0 ? -0.1 : 0.1)).toFixed(3),
                )
              "
            />
          </label>
          <label class="flex items-center justify-between">
            <span class="mr-1">Z</span>
            <input
              v-model="dockingBoxZ"
              class="bg-white/30 rounded-sm w-full text-right user-invalid:bg-orange-400 disabled:cursor-not-allowed"
              title="Wheel to change the value"
              type="number"
              required
              pattern="^-?\d+(\.\d{1,3})?$"
              step="0.001"
              @wheel.prevent="
                dockingBoxZ = parseFloat(
                  (dockingBoxZ + ($event.deltaY > 0 ? -0.1 : 0.1)).toFixed(3),
                )
              "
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
