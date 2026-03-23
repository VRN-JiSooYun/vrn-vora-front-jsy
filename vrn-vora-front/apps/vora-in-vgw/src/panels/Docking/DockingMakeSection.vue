<script setup lang="ts">
import { computed, ref, watch, watchEffect } from 'vue'
import { watchDebounced } from '@vueuse/core'
import { useSubject, useSubscription } from '@vueuse/rxjs'
import {
  IconButton,
  IconifyIcon,
  PanelSection,
} from '@vrn-vora-front/components-base'
import { dockingClient } from '../../clients/DockingClient'
import DockingLigandFieldset from './DockingLigandFieldset.vue'
import type { LigandForDocking, SetMakeFormParams } from './types'
import { useVoraMolstar } from '../../voramolstar/store'
import { useUser } from '../../user/store'
import { computedObservable } from '../../utils/composable/rxjs'
import { OrderedSet } from 'molstar/lib/mol-data/int'
import { format } from 'date-fns'
import { useNotificationStore } from '../../notification/store'
import {
  useDockingJobsInSession,
  useDockingRunning,
} from '../../queries/docking'
import { Vec3 } from 'molstar/lib/mol-math/linear-algebra'
import { StructureElement } from 'molstar/lib/mol-model/structure'
import { StateTransforms } from 'molstar/lib/mol-plugin-state/transforms'
import { StateObjectRef } from 'molstar/lib/mol-state'

const emit = defineEmits<{
  jobcreated: []
}>()

const vm$ = useVoraMolstar()
const vm = vm$.vm!

const anySelection = useSubject(vm.managers.interaction.anySelection)

const user = useUser()
const noti$ = useNotificationStore()

const DefaultValues = {
  program: 'autodock_gpu',
  pose: 20,
} as const

function getProteinChainIds(
  entry: (typeof vm.managers.structure.entriesIsPdbOrCif)[number],
) {
  return entry.firstModel.protein.chains
    .values()
    .map((chain) => chain.chain)
    .toArray()
}

const proteinChainOptions = computedObservable(
  vm.managers.structure.changed,
  () =>
    vm.managers.structure.entriesIsPdbOrCif.flatMap((entry) =>
      getProteinChainIds(entry).map((chain) => ({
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
          e.data.ref === pc.entryRef &&
          getProteinChainIds(e).includes(pc.chain),
      ),
    )
  }),
)

function highlightProteinChain(option: {
  chain: string
  entryRef?: string
  entry?: (typeof proteinChainOptions.value)[number]['entry']
}) {
  const entry =
    option.entry ??
    vm.managers.structure.entriesIsPdbOrCif.find(
      (e) => e.data.ref === option.entryRef,
    )
  if (entry == null) return

  const chain = entry.firstModel.protein.chains.get(option.chain)
  if (chain == null) return

  const loci = chain.toLoci()
  if (loci != null) vm.managers.interaction.highlightOnly(loci)
}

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
        type: 'warning',
        service: 'docking',
        title: 'Chains from different entry cannot be added together.',
      })
      return
    }

    if (proteinChains.value.some((pc) => pc.chain === chain)) {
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
      type: 'warning',
      service: 'docking',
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
      type: 'warning',
      service: 'docking',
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

const program = ref<'autodock_gpu' | 'glide'>(DefaultValues.program)
let cageRepr: ReturnType<typeof vm.managers.shape.createDockingCage> | null =
  null
const dockingBoxCubeLock = ref<boolean>(false)
watchEffect(() => {
  if (program.value === 'glide') dockingBoxCubeLock.value = true
})

/**
 * center_x
 */
const dockingBoxX = ref<number>(0)
/**
 * size_x
 */
const dockingBoxWidth = ref<number>(0)

/**
 * center_y
 */
const dockingBoxY = ref<number>(0)
/**
 * size_y
 */
const dockingBoxHeight = ref<number>(0)

/**
 * center_z
 */
const dockingBoxZ = ref<number>(0)
/**
 * size_z
 */
const dockingBoxDepth = ref<number>(0)

const dockingBoxForceDrawTrigger = ref<boolean>(false)

function resetDockingBox() {
  dockingBoxX.value = 0
  dockingBoxY.value = 0
  dockingBoxZ.value = 0

  dockingBoxWidth.value = 0
  dockingBoxHeight.value = 0
  dockingBoxDepth.value = 0
}

function extractDockingBoxFromtSelection() {
  if (vm.plugin.managers.structure.selection.elementCount() === 0) {
    noti$.push({
      type: 'warning',
      service: 'docking',
      title: 'No selection found.',
    })
    return
  }

  vm.managers.shape.remove(cageRepr)

  const positions = vm.plugin.managers.structure.selection.entries
    .entries()
    .flatMap(([ref, entry]) => {
      const r = StateObjectRef.resolveAndCheck(vm.plugin.state.data, ref)!
      const o = vm.plugin.state.data.selectQ((q) =>
        q
          .byRef(r.transform.ref)
          .subtree()
          .withTransformer(
            StateTransforms.Model.TransformStructureConformation,
          ),
      )[0]

      const loci = o
        ? StructureElement.Loci.remap(entry.selection, o!.obj!.data!)
        : entry.selection

      return loci.elements.flatMap(({ unit, indices }) => {
        const vec = Vec3()
        return OrderedSet.toArray(indices)
          .map((i) => unit.elements[i]!)
          .map((eIdx) => {
            unit.conformation.position(eIdx, vec)
            return {
              x: vec[0]!,
              y: vec[1]!,
              z: vec[2]!,
            }
          })
      })
    })
    .toArray()

  const meanX = positions.reduce((sum, p) => sum + p.x, 0) / positions.length
  const meanY = positions.reduce((sum, p) => sum + p.y, 0) / positions.length
  const meanZ = positions.reduce((sum, p) => sum + p.z, 0) / positions.length

  const size = program.value === 'autodock_gpu' ? 23 : 30

  dockingBoxX.value = parseFloat(meanX.toFixed(3))
  dockingBoxY.value = parseFloat(meanY.toFixed(3))
  dockingBoxZ.value = parseFloat(meanZ.toFixed(3))

  dockingBoxWidth.value = size
  dockingBoxHeight.value = size
  dockingBoxDepth.value = size

  dockingBoxForceDrawTrigger.value = !dockingBoxForceDrawTrigger.value // trigger redraw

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
    dockingBoxForceDrawTrigger,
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
      cageRepr = vm.managers.shape.createDockingCage([x, y, z], [w, h, d])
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

const pose = ref<number>(DefaultValues.pose) // number of poses
const jobName = ref<string>('') // job name
const jobNameAutoSuggest = computed(() => {
  if (user.id == null || user.id === '') return ''
  if (proteinChains.value.length === 0) return ''

  const entryRef = proteinChains.value.at(0)!.entryRef
  const entryLabel = vm.managers.structure.entriesIsPdbOrCif.find(
    (e) => e.data.ref === entryRef,
  )?.data.cell?.obj?.label

  if (entryLabel == null || entryLabel === '') return ''

  return `${format(new Date(), 'yyMMdd')}_${user.localPart}_${entryLabel}_${proteinChains.value.map((pc) => pc.chain).join('')}`
})

const isReadyToMakeDockingJob = computed<string | true>(() => {
  if (proteinChains.value.length === 0) {
    return 'At least one protein chain is required.'
  }

  if (ligands.value.length === 0) {
    return 'At least one ligand is required.'
  }

  if (ligands.value.some((ligand) => ligand.name.trim() === '')) {
    return 'All ligands must have a name.'
  }

  if (
    new Set(ligands.value.map((ligand) => ligand.name.trim())).size !==
    ligands.value.length
  ) {
    return 'Ligand names must be unique.'
  }

  if (
    dockingBoxWidth.value < 1 ||
    dockingBoxHeight.value < 1 ||
    dockingBoxDepth.value < 1
  ) {
    return 'Docking box size must be at least 1Å for each edge.'
  }

  if (
    program.value === 'glide' &&
    !(
      dockingBoxWidth.value === dockingBoxHeight.value &&
      dockingBoxHeight.value === dockingBoxDepth.value
    )
  ) {
    return 'For G Dock, all edges of the docking box must be of equal size.'
  }

  if (jobName.value.trim() === '' && jobNameAutoSuggest.value.trim() === '') {
    return 'Job name is required.'
  }

  return true
})

async function tryMakeDockingJob() {
  if (typeof isReadyToMakeDockingJob.value === 'string') {
    noti$.push({
      type: 'error',
      service: 'docking',
      title: isReadyToMakeDockingJob.value,
    })
    return
  }

  const entry = vm.managers.structure.entriesIsPdbOrCif.find(
    (e) => e.data.ref === proteinChains.value.at(0)!.entryRef,
  )
  const chains = proteinChains.value.map((pc) => pc.chain).sort()

  // get transformed structure if exists or original whole structure
  const structures = [
    entry!.firstModel.transformedStructureRef ?? entry!.firstModel.structure!,
  ]
  let file: File
  let exportLease:
    | {
        structure: (typeof structures)[number]
        dispose: () => Promise<void>
      }
    | undefined
  try {
    exportLease = await entry!.firstModel.createVisibleExportStructure(
      structures[0]!,
      `${entry!.data.obj!.label}_${chains.join('_')}_visible_export`,
    )
    file = vm.managers.structure.exportToCif(
      `${entry!.data.obj!.label}_${chains.join('_')}`,
      [exportLease.structure],
    )
  } catch (error) {
    noti$.push({
      type: 'error',
      service: 'docking',
      title: 'Failed to prepare protein export for docking.',
      detail: (error as Error).message,
    })
    return
  } finally {
    if (exportLease) await exportLease.dispose()
  }

  const protein = {
    file,
    chain_ids: chains,
  }

  const jobNameFinal =
    jobName.value.trim() === ''
      ? jobNameAutoSuggest.value
      : jobName.value.trim()

  dockingClient
    .makeJob(
      jobNameFinal,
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
    .then((result) => {
      useDockingJobsInSession().jobs.add(result.job_id)

      useDockingRunning().refetch()
      noti$.push({
        type: 'success',
        service: 'docking',
        title: 'Docking job created successfully.',
        detail: result.job_info.jobname,
      })

      // reset form
      program.value = DefaultValues.program
      proteinChains.value = []
      ligands.value = []
      resetDockingBox()
      pose.value = DefaultValues.pose
      jobName.value = ''

      emit('jobcreated')
    })
    .catch((err) => {
      noti$.push({
        type: 'error',
        service: 'docking',
        title: 'Failed to create docking job. ' + (err?.message ?? ''),
      })
    })
}

defineExpose({
  setForm: (params: SetMakeFormParams) => {
    program.value = params.program
    proteinChains.value = params.proteinChains
    ligands.value = params.ligands
    dockingBoxX.value = params.dockingBox.centerX
    dockingBoxY.value = params.dockingBox.centerY
    dockingBoxZ.value = params.dockingBox.centerZ
    dockingBoxWidth.value = params.dockingBox.width
    dockingBoxHeight.value = params.dockingBox.height
    dockingBoxDepth.value = params.dockingBox.depth
    pose.value = params.pose
    jobName.value = params.jobName
  },
})
</script>

<template>
  <PanelSection
    title="MAKE DOCKING"
    :initial="{ open: true, height: 1000 }"
  >
    <form
      class="flex flex-col gap-0.5 p-2 pb-8 w-full text-xs"
      @submit.prevent
    >
      <h2 class="font-bold text-base">Program</h2>

      <fieldset class="border-l-2 border-black pl-2 hover:bg-white/10">
        <label class="mr-2 inline-flex flex-row items-center gap-1">
          <input
            v-model="program"
            required
            type="radio"
            name="program"
            value="autodock_gpu"
          />
          A Dock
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
        <label class="inline-flex flex-row items-center gap-1">
          <input
            v-model="program"
            required
            type="radio"
            name="program"
            value="glide"
          />
          G Dock
          <span
            class="text-base"
            title="Accurate 🎯"
          >
            <IconifyIcon
              collection="codicon"
              name="info"
            />
          </span>
        </label>
      </fieldset>

      <!-- <div class="h-0 w-full border-b-[1px] border-white/40"></div> -->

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
            @mouseenter="highlightProteinChain(proteinChain!)"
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
        @reset="ligands = []"
      />

      <h2 class="font-bold text-base mt-3">Parameter</h2>
      <!-- <div class="h-0 w-full border-b-[1px] border-white/40"></div> -->

      <fieldset class="border-l-2 border-black pl-2 hover:bg-white/10">
        <div class="mb-[6px] flex flex-row justify-between items-center">
          <span class="font-bold text-sm"> Docking Box </span>
          <IconButton
            category="fluent"
            name="arrow-reset-24-filled"
            preset="default"
            title="Reset Docking Box"
            @click="resetDockingBox"
          />
        </div>

        <button
          type="button"
          class="bg-purple-800 hover:bg-purple-900 text-white font-bold text-xs px-1 py-1 mb-1.5 cursor-pointer disabled:cursor-not-allowed disabled:bg-black/50"
          title="Extract a docking box from selections"
          :disabled="!anySelection"
          @click="extractDockingBoxFromtSelection"
        >
          <IconifyIcon
            collection="fluent"
            name="eyedropper-16-filled"
            class="inline"
          />
          Extract
        </button>

        <div
          class="text-gray-900 mb-1"
          title="Center Position of Docking Box"
        >
          Position
        </div>
        <div class="flex flex-row justify-between flex-nowrap gap-4 mb-2.5">
          <label class="flex items-center justify-between flex-1">
            <span
              class="mr-1"
              title="Center X"
              >X</span
            >
            <input
              v-model="dockingBoxX"
              class="bg-white rounded-sm w-full text-right gap-to-spin user-invalid:bg-orange-400 disabled:cursor-not-allowed"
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
          <label class="flex items-center justify-between flex-1">
            <span
              class="mr-1"
              title="Center Y"
              >Y</span
            >
            <input
              v-model="dockingBoxY"
              class="bg-white rounded-sm w-full text-right gap-to-spin user-invalid:bg-orange-400 disabled:cursor-not-allowed"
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
          <label class="flex items-center justify-between flex-1">
            <span
              class="mr-1"
              title="Center Z"
              >Z</span
            >
            <input
              v-model="dockingBoxZ"
              class="bg-white rounded-sm w-full text-right gap-to-spin user-invalid:bg-orange-400 disabled:cursor-not-allowed"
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
          <span class="text-gray-900 mb-1"> Size </span>
          <IconButton
            category="mdi"
            :name="dockingBoxCubeLock ? 'link-variant' : 'link-variant-off'"
            preset="default"
            title="Lock Docking Box Edge Sizes"
            :disabled="program === 'glide'"
            @click="dockingBoxCubeLock = !dockingBoxCubeLock"
          />
        </div>
        <div class="flex flex-row justify-between flex-nowrap gap-4 mb-1">
          <label class="flex items-center justify-between flex-1">
            <span
              class="mr-1"
              title="Width (Å)"
              >W
            </span>
            <input
              v-model="dockingBoxWidth"
              type="number"
              required
              class="bg-white rounded-sm w-full text-right gap-to-spin disabled:cursor-not-allowed"
              min="1"
              step="1"
            />
          </label>
          <label class="flex items-center justify-between flex-1">
            <span
              class="mr-1"
              title="Height (Å)"
              >H</span
            >
            <input
              v-model="dockingBoxHeight"
              type="number"
              required
              class="bg-white rounded-sm w-full text-right gap-to-spin disabled:cursor-not-allowed"
              min="1"
              step="1"
            />
          </label>
          <label class="flex items-center justify-between flex-1">
            <span
              class="mr-1"
              title="Depth (Å)"
              >D</span
            >
            <input
              v-model="dockingBoxDepth"
              type="number"
              required
              class="bg-white rounded-sm w-full text-right gap-to-spin disabled:cursor-not-allowed"
              min="1"
              step="1"
            />
          </label>
        </div>
      </fieldset>

      <div class="h-0 w-full border-b border-white/40"></div>

      <fieldset class="border-l-2 border-black pl-2 hover:bg-white/10">
        <div class="text-sm font-bold mb-[6px]">Pose</div>

        <label class="flex flex-row items-center justify-between">
          <span class="mr-3"> Number </span>
          <input
            v-model.number="pose"
            type="number"
            required
            class="bg-white rounded-sm w-full text-right gap-to-spin"
            min="1"
            step="1"
          />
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
        :disabled="isReadyToMakeDockingJob !== true"
        :title="
          typeof isReadyToMakeDockingJob === 'string'
            ? isReadyToMakeDockingJob
            : undefined
        "
        @click="tryMakeDockingJob"
      >
        Start Docking 💨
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
