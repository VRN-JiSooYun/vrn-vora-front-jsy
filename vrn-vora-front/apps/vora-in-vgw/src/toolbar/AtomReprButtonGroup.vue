<script setup lang="ts">
import { ref } from 'vue'
import { useLocalStorage, useToggle } from '@vueuse/core'
import { Color } from 'molstar/lib/mol-util/color'
import { StateTransforms } from 'molstar/lib/mol-plugin-state/transforms'
import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import {
  ButtonGroup,
  ColorPicker,
  IconButton,
} from '@vrn-vora-front/components-base'
import {
  BasicColors,
  VoraSSQOperators,
  VoraStructureSelectionQueries,
} from '@vrn-vora-front/components-molstar'
import { useVoraMolstar } from '../voramolstar/store'

const vm$ = useVoraMolstar()
const vm = vm$.vm!

function getTargets() {
  const targets = (
    vm.managers.interaction.anySelection.value
      ? vm.plugin.managers.structure.hierarchy.selection.structures
      : vm.plugin.managers.structure.hierarchy.current.structures
  )
    .filter((s) => vm.plugin.state.data.cells.has(s.cell.transform.ref))
    .filter((s) =>
      vm$.includedModels.some((m) => m.structure.ref === s.cell.transform.ref),
    ) // included only

  return targets
}

function getSelection() {
  return vm.managers.interaction.anySelection.value
    ? StructureSelectionQueries.current
    : StructureSelectionQueries.all
}

function getResidues() {
  const allResidues = vm$.includedModels // included only
    .flatMap((m) => [
      ...m.protein.chains.values().toArray(),
      ...m.nucleic.chains.values().toArray(),
      ...m.ligand.chains.values().toArray(),
      ...m.lipid.chains.values().toArray(),
      ...m.ion.chains.values().toArray(),
      ...m.water.chains.values().toArray(),
    ])
    .flatMap((c) => c.residues.values().toArray())
    .filter((r) => !r.model.isResidueDeleted(r.residue))

  return vm.managers.interaction.anySelection.value
    ? allResidues.filter((r) => r.selection.state !== 'none')
    : allResidues
}

async function ensureResidueComponents(
  residues: ReturnType<typeof getResidues>,
  batchSize = 8,
) {
  for (let i = 0; i < residues.length; i += batchSize) {
    const batch = residues.slice(i, i + batchSize)
    await Promise.all(batch.map((residue) => residue.ensureComponent()))
  }
}

async function setHydrogenVisibility(
  residues: ReturnType<typeof getResidues>,
  options: {
    ignoreHydrogens: boolean
    ignoreHydrogensVariant: 'all' | 'non-polar'
  },
) {
  if (residues.length === 0) return

  const residuesByModel = new Map<
    (typeof vm$.includedModels)[number],
    (typeof residues)[number]['residue'][]
  >()
  for (const residue of residues) {
    const groupedResidues = residuesByModel.get(residue.model)
    if (groupedResidues == null) {
      residuesByModel.set(residue.model, [residue.residue])
    } else {
      groupedResidues.push(residue.residue)
    }
  }

  let usedModelLevelApi = false
  let modelApiFailed = false
  for (const [model, modelResidues] of residuesByModel.entries()) {
    const setHydrogenVisibilityOnAtomRepr = (
      model as {
        setHydrogenVisibilityOnAtomRepr?: (
          residues: (typeof modelResidues),
          options: typeof options,
        ) => Promise<void>
      }
    ).setHydrogenVisibilityOnAtomRepr

    if (typeof setHydrogenVisibilityOnAtomRepr === 'function') {
      try {
        usedModelLevelApi = true
        await setHydrogenVisibilityOnAtomRepr(modelResidues, options)
      } catch (error) {
        modelApiFailed = true
        break
      }
    }
  }

  if (usedModelLevelApi && !modelApiFailed) return

  // 구버전 런타임(모델 API 미존재) 호환 fallback
  // state tree에서 Vora atom repr 태그를 직접 찾아 업데이트
  const fallbackUpdate = vm.plugin.build()
  let touched = 0

  for (const cell of vm.plugin.state.data.cells.values()) {
    const transform = cell.transform as
      | {
          tags?: Iterable<string>
          transformer?: { id?: string }
        }
      | undefined

    const transformerId = transform?.transformer?.id ?? ''
    if (!transformerId.includes('structure-representation-3d')) continue

    const tags = transform?.tags == null ? [] : Array.from(transform.tags)
    const isVoraAtomRepr = tags.some(
      (tag) =>
        tag === 'vora-atom-reprs' ||
        tag.startsWith('vora-atom-reprs-') ||
        tag.startsWith('vora-ball-and-stick-') ||
        tag.startsWith('vora-spacefill-') ||
        tag.startsWith('vora-stick-'),
    )
    if (!isVoraAtomRepr) continue

    fallbackUpdate
      .to(cell.transform.ref)
      .update(StateTransforms.Representation.StructureRepresentation3D, (old) => {
        const typeParams = old.type.params as Record<string, unknown>
        typeParams.ignoreHydrogens = options.ignoreHydrogens
        typeParams.ignoreHydrogensVariant = options.ignoreHydrogensVariant
      })
    touched += 1
  }

  if (touched > 0) {
    await fallbackUpdate.commit()
    return
  }

  // 마지막 보루: residue 경로
  await ensureResidueComponents(residues)
  const legacyUpdate = vm.plugin.build()
  for (const residue of residues) {
    if (options.ignoreHydrogens) residue.hideNonPolarHydrogens(legacyUpdate)
    else residue.showAllHydrogens(legacyUpdate)
  }
  await legacyUpdate.commit()
}

async function off() {
  const residues = getResidues()
  if (residues.length === 0) return

  const residuesByModel = new Map<
    (typeof vm$.includedModels)[number],
    (typeof residues)[number]['residue'][]
  >()
  for (const residue of residues) {
    const groupedResidues = residuesByModel.get(residue.model)
    if (groupedResidues == null) {
      residuesByModel.set(residue.model, [residue.residue])
    } else {
      groupedResidues.push(residue.residue)
    }
  }

  for (const [model, modelResidues] of residuesByModel.entries()) {
    await model.removeResiduesFromGroupedAtomRepr(modelResidues)
  }
}

async function hideNonPolarHydrogen() {
  try {
    const residues = getResidues()
    await setHydrogenVisibility(residues, {
      ignoreHydrogens: true,
      ignoreHydrogensVariant: 'non-polar',
    })
  } catch (error) {
    console.error('[AtomRepr] hideNonPolarHydrogen failed', error)
  }
}

async function showAllHydrogen() {
  try {
    const residues = getResidues()
    await setHydrogenVisibility(residues, {
      ignoreHydrogens: false,
      ignoreHydrogensVariant: 'all',
    })
  } catch (error) {
    console.error('[AtomRepr] showAllHydrogen failed', error)
  }
}

async function turnOnLine() {
  const residues = getResidues()
  if (residues.length === 0) return

  const residuesByModel = new Map<
    (typeof vm$.includedModels)[number],
    (typeof residues)[number]['residue'][]
  >()
  for (const residue of residues) {
    const groupedResidues = residuesByModel.get(residue.model)
    if (groupedResidues == null) {
      residuesByModel.set(residue.model, [residue.residue])
    } else {
      groupedResidues.push(residue.residue)
    }
  }

  for (const [model, modelResidues] of residuesByModel.entries()) {
    await model.addResiduesToGroupedAtomRepr('line', modelResidues)
  }
}

async function turnOnStick(
  thickness: 'very-thin' | 'thin' | 'medium' | 'thick' | 'very-thick',
) {
  const residues = getResidues()
  if (residues.length === 0) return

  const residuesByModel = new Map<
    (typeof vm$.includedModels)[number],
    (typeof residues)[number]['residue'][]
  >()
  for (const residue of residues) {
    const groupedResidues = residuesByModel.get(residue.model)
    if (groupedResidues == null) {
      residuesByModel.set(residue.model, [residue.residue])
    } else {
      groupedResidues.push(residue.residue)
    }
  }

  for (const [model, modelResidues] of residuesByModel.entries()) {
    await model.addResiduesToGroupedAtomRepr('stick', modelResidues, {
      level: thickness,
    })
  }
}

async function turnOnBallAndStick() {
  const residues = getResidues()
  if (residues.length === 0) return

  const residuesByModel = new Map<
    (typeof vm$.includedModels)[number],
    (typeof residues)[number]['residue'][]
  >()
  for (const residue of residues) {
    const groupedResidues = residuesByModel.get(residue.model)
    if (groupedResidues == null) {
      residuesByModel.set(residue.model, [residue.residue])
    } else {
      groupedResidues.push(residue.residue)
    }
  }

  for (const [model, modelResidues] of residuesByModel.entries()) {
    await model.addResiduesToGroupedAtomRepr('ball-and-stick', modelResidues)
  }
}

async function turnOnCPK() {
  const residues = getResidues()
  if (residues.length === 0) return

  const residuesByModel = new Map<
    (typeof vm$.includedModels)[number],
    (typeof residues)[number]['residue'][]
  >()
  for (const residue of residues) {
    const groupedResidues = residuesByModel.get(residue.model)
    if (groupedResidues == null) {
      residuesByModel.set(residue.model, [residue.residue])
    } else {
      groupedResidues.push(residue.residue)
    }
  }

  for (const [model, modelResidues] of residuesByModel.entries()) {
    await model.addResiduesToGroupedAtomRepr('spacefill', modelResidues)
  }
}

const [show, toggle] = useToggle()
function offColorDialog() {
  vm.managers.interaction.reapplySelectionMarks()
  toggle(false)
}

const recentColors = useLocalStorage<
  {
    pinnded: boolean
    color: `#${string}`
  }[]
>('VGW_VORA_ATOMREPRS_RECENTCOLORS', [])

const carbonAtomsOnly = ref(true)

let changeColorDebounceTimeoutId: number | null = null
let changeColorAnimationFrame: number | null = null
function changeColor(hexStyle: `#${string}`) {
  if (changeColorAnimationFrame !== null) {
    cancelAnimationFrame(changeColorAnimationFrame)
    changeColorAnimationFrame = null
  }

  changeColorAnimationFrame = requestAnimationFrame(() => {
    changeColorAnimationFrame = null

    const selection = getSelection()

    const color = Color.fromHexStyle(hexStyle)
    vm.plugin.managers.structure.component.applyTheme(
      {
        action: { name: 'color', params: { color } },
        representations: ['line', 'ball-and-stick', 'spacefill'],
        selection: carbonAtomsOnly.value
          ? selection === StructureSelectionQueries.all
            ? VoraStructureSelectionQueries.Carbon
            : VoraSSQOperators.Intersect(
                selection,
                VoraStructureSelectionQueries.Carbon,
              )
          : selection,
      },
      getTargets(),
    )

    vm.managers.interaction.clearEveryMarks()

    if (changeColorDebounceTimeoutId) clearTimeout(changeColorDebounceTimeoutId)

    changeColorDebounceTimeoutId = setTimeout(() => {
      const existIndex = recentColors.value.findIndex(
        (rc) => rc.color.toLowerCase() === hexStyle.toLowerCase(),
      )

      let next = recentColors.value
      if (existIndex < 0) {
        next = [
          ...recentColors.value,
          {
            pinnded: false,
            color: hexStyle,
          },
        ]
      } else {
        const exist = recentColors.value.at(existIndex)!
        if (!exist.pinnded) {
          next = recentColors.value.toSpliced(existIndex, 1).concat({
            pinnded: false,
            color: exist.color,
          })
        }
      }

      if (next.length > 8) {
        const pinnded = next.filter((rc) => rc.pinnded)
        const unpinned = next.filter((rc) => !rc.pinnded)
        unpinned.shift()

        recentColors.value = pinnded.concat(unpinned)
      } else {
        recentColors.value = next
      }
      changeColorDebounceTimeoutId = null
    }, 200)
  })
}

// currently, this function does resetting color only
// because repr is already colored by element when created
function colorByElement() {
  vm.plugin.managers.structure.component.applyTheme(
    {
      action: {
        name: 'resetColor',
        params: {},
      },
      representations: ['line', 'ball-and-stick', 'spacefill'],
      selection: getSelection(),
    },
    getTargets(),
  )
}
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="string"
      name="Off"
      class="noto-sans-kr text-[14px] font-extrabold"
      title="Off"
      @click="off"
    />
    <div class="group relative">
      <IconButton
        preset="toolbar"
        category="codicon"
        name="circle-large-filled"
        title="Show Polar Hydrogens Only"
        class="relative"
        @click="hideNonPolarHydrogen"
      >
        <div
          class="absolute left-0 right-0 z-1 w-full h-full flex items-center justify-center pl-px text-[16px] text-[#6659a9]! font-extrabold"
        >
          H
        </div>
      </IconButton>
      <div
        class="hidden group-hover:z-1 group-hover:flex absolute left-0 top-full bg-[#7f6fd3] flex-col items-stretch"
      >
        <IconButton
          preset="toolbar"
          category="string"
          name="All"
          class="noto-sans-kr text-[16px] font-extrabold w-fit p-2"
          title="Show Polar Hydrogens Only"
          @click="showAllHydrogen"
        />
      </div>
    </div>

    <IconButton
      preset="toolbar"
      category="custom"
      name="atomLine"
      class="*:scale-[65%]"
      title="Line"
      @click="turnOnLine"
    />
    <div class="group relative">
      <IconButton
        preset="toolbar"
        category="custom"
        name="atomStick"
        class="*:scale-[65%]"
        title="Stick Medium"
        @click="turnOnStick('medium')"
      />

      <div
        class="hidden group-hover:z-1 group-hover:flex absolute left-0 top-full bg-[#7f6fd3] flex-col items-stretch"
      >
        <IconButton
          preset="toolbar"
          category="custom"
          name="atomStickVeryThin"
          title="Stick VeryThin"
          class="*:scale-[65%]"
          @click="turnOnStick('very-thin')"
        />
        <IconButton
          preset="toolbar"
          category="custom"
          name="atomStickThin"
          title="Stick Thin"
          class="*:scale-[65%]"
          @click="turnOnStick('thin')"
        />
        <IconButton
          preset="toolbar"
          category="custom"
          name="atomStickMedium"
          title="Stick Medium - Default Value"
          class="*:scale-[65%] bg-green-400/30"
          @click="turnOnStick('medium')"
        />
        <IconButton
          preset="toolbar"
          category="custom"
          name="atomStickThick"
          title="Stick Thick"
          class="*:scale-[65%]"
          @click="turnOnStick('thick')"
        />
        <IconButton
          preset="toolbar"
          category="custom"
          name="atomStickVeryThick"
          title="Stick VeryThick"
          class="*:scale-[65%]"
          @click="turnOnStick('very-thick')"
        />
      </div>
    </div>
    <IconButton
      preset="toolbar"
      category="custom"
      name="atomBallAndStick"
      class="*:scale-[65%]"
      title="Ball and Stick"
      @click="turnOnBallAndStick"
    />
    <IconButton
      preset="toolbar"
      category="custom"
      name="atomCPK"
      class="*:scale-[65%]"
      title="CPK"
      @click="turnOnCPK"
    />
    <div class="group relative">
      <IconButton
        preset="toolbar"
        category="fluent"
        name="color-24-filled"
        title="Color"
        class="text-[22px]"
        :pressed="show"
        @click="toggle()"
      />

      <div
        v-if="show"
        class="fixed top-0 left-0 w-dvw h-dvh bg-transparent cursor-auto"
        @click="offColorDialog"
      />
      <div
        v-show="show"
        class="z-1 flex flex-col gap-2 w-[240px] p-2 absolute right-0 top-full bg-[#7f6fd3]"
      >
        <div>
          <span class="text-base font-bold text-white block mb-1"
            >Basic Color</span
          >
          <div class="w-fit grid grid-rows-4 grid-cols-8 gap-x-1 gap-y-1">
            <button
              v-for="color in BasicColors"
              :key="color"
              type="button"
              class="size-6 cursor-pointer hover:outline hover:active:outline-2"
              :style="{ backgroundColor: color }"
              @click="changeColor(color)"
            ></button>
          </div>
        </div>
        <div>
          <span class="text-base font-bold text-white block mb-1"
            >Recent Color</span
          >
          <div class="flex flex-row gap-x-1">
            <div
              v-for="recent in recentColors"
              :key="recent.color"
              :title="recent.color"
              class="size-6 relative shrink-0 cursor-pointer"
              :style="{
                backgroundColor: recent.color,
              }"
              @click="changeColor(recent.color)"
            >
              <input
                type="checkbox"
                class="absolute top-px left-px cursor-pointer"
                :checked="recent.pinnded"
                @click.stop="
                  (e) => {
                    recent.pinnded = (e.target as HTMLInputElement).checked
                    const pinned = recentColors.filter((rc) => rc.pinnded)
                    const unpinned = recentColors.filter((rc) => !rc.pinnded)
                    recentColors = pinned.concat(unpinned)
                  }
                "
              />
            </div>

            <div
              v-for="n in 8 - recentColors.length"
              :key="n"
              class="size-6 relative shrink-0 bg-transparent border border-white/20"
            ></div>
          </div>
        </div>

        <div class="mt-1">
          <label class="flex flex-row items-center gap-1">
            <input
              v-model="carbonAtomsOnly"
              type="checkbox"
            />
            <span class="text-sm font-semibold text-white"
              >Carbon atoms only</span
            >
          </label>
        </div>

        <div>
          <span class="text-base font-bold text-white block mb-1"
            >Custom Color</span
          >
          <ColorPicker
            class="h-[130px]!"
            @change="changeColor($event as `#${string}`)"
          />
          <IconButton
            preset="default"
            category="string"
            name="Color by Element"
            class="mt-2.5 h-auto py-1 w-full bg-black/10 hover:bg-black/20 hover:active:bg-black/30 px-1 text-[14px] font-bold"
            @click="colorByElement"
          />
        </div>
      </div>
    </div>
  </ButtonGroup>
</template>
