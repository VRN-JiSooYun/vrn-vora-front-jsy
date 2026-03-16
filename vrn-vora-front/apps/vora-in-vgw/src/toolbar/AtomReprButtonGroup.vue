<script setup lang="ts">
import { ref } from 'vue'
import { useLocalStorage, useToggle } from '@vueuse/core'
import { Color } from 'molstar/lib/mol-util/color'
import {
  ButtonGroup,
  ColorPicker,
  IconButton,
} from '@vrn-vora-front/components-base'
import {
  BasicColors,
  type AtomReprResidueKey,
} from '@vrn-vora-front/components-molstar'
import { useVoraMolstar } from '../voramolstar/store'

const vm$ = useVoraMolstar()
const vm = vm$.vm!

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

  return vm.managers.interaction.anySelection.value
    ? allResidues.filter((r) => r.selection.state !== 'none')
    : allResidues
}

type ResidueLike = {
  model: { structure: { ref: string } }
  chain: { entity: { component: { ref: string } } }
  residue: { chain: string; authSeqId: number }
}

type AtomReprKind =
  | 'line'
  | 'stick-very-thin'
  | 'stick-thin'
  | 'stick-medium'
  | 'stick-thick'
  | 'stick-very-thick'
  | 'ball-and-stick'
  | 'spacefill'

function toResidueReprKey(residue: ResidueLike): AtomReprResidueKey {
  return {
    entityRef: residue.chain.entity.component.ref,
    structureRef: residue.model.structure.ref,
    chainId: residue.residue.chain,
    authSeqId: residue.residue.authSeqId,
  }
}

async function applyAtomReprKind(kind?: AtomReprKind) {
  const residues = getResidues()
  if (residues.length === 0) return

  const keys = residues.map(toResidueReprKey)
  const structureManager = vm.managers.structure
  structureManager.setAtomReprKind(keys, kind)
  await structureManager.reapplyAtomRepresentations()
}

async function off() {
  await applyAtomReprKind(undefined)
}

async function hideNonPolarHydrogen() {
  const residues = getResidues()
  if (residues.length === 0) return

  const keys = residues.map(toResidueReprKey)
  const structureManager = vm.managers.structure
  structureManager.setAtomReprHydrogenMode(keys, 'non-polar')
  await structureManager.reapplyAtomRepresentations()
}

async function showAllHydrogen() {
  const residues = getResidues()
  if (residues.length === 0) return

  const keys = residues.map(toResidueReprKey)
  const structureManager = vm.managers.structure
  structureManager.setAtomReprHydrogenMode(keys, 'all')
  await structureManager.reapplyAtomRepresentations()
}

async function turnOnLine() {
  await applyAtomReprKind('line')
}

async function turnOnStick(
  thickness: 'very-thin' | 'thin' | 'medium' | 'thick' | 'very-thick',
) {
  const kind: AtomReprKind = (() => {
    switch (thickness) {
      case 'very-thin':
        return 'stick-very-thin'
      case 'thin':
        return 'stick-thin'
      case 'medium':
        return 'stick-medium'
      case 'thick':
        return 'stick-thick'
      case 'very-thick':
        return 'stick-very-thick'
    }
  })()

  await applyAtomReprKind(kind)
}

async function turnOnBallAndStick() {
  await applyAtomReprKind('ball-and-stick')
}

async function turnOnCPK() {
  await applyAtomReprKind('spacefill')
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

  changeColorAnimationFrame = requestAnimationFrame(async () => {
    changeColorAnimationFrame = null

    const residues = getResidues()
    if (residues.length === 0) return

    const keys = residues.map(toResidueReprKey)
    const color = Color.fromHexStyle(hexStyle)
    const structureManager = vm.managers.structure
    structureManager.setAtomReprColor(
      keys,
      color,
      carbonAtomsOnly.value ? 'carbon' : 'all',
    )
    await structureManager.reapplyAtomRepresentations()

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
// because repr uses element-symbol theme by default.
async function colorByElement() {
  const residues = getResidues()
  if (residues.length === 0) return

  const keys = residues.map(toResidueReprKey)
  const structureManager = vm.managers.structure
  structureManager.setAtomReprColor(keys, undefined)
  await structureManager.reapplyAtomRepresentations()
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
