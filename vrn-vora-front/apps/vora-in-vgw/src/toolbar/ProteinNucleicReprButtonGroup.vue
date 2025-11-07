<script setup lang="ts">
import {
  ButtonGroup,
  IconButton,
  ColorPicker,
} from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { Color } from 'molstar/lib/mol-util/color'
import {
  VoraSSQOperators,
  VoraStructureSelectionQueries,
} from '@vrn-vora-front/components-molstar'
import { useSubject } from '@vueuse/rxjs'
import { useLocalStorage, useToggle } from '@vueuse/core'

const BasicColors = [
  '#ffff6b',
  '#ffff2e',
  '#ffda6b',
  '#ff962e',
  '#ff622e',
  '#ff557f',
  '#ff2e2e',
  '#ff0000',
  '#ff2eff',
  '#ff6bff',
  '#ff6bb5',
  '#ffaaff',
  '#da6bff',
  '#b56bff',
  '#cb2eff',
  '#962eff',
  '#0000ff',
  '#2e2eff',
  '#6b6bff',
  '#aaaaff',
  '#6bb5ff',
  '#2090ff',
  '#00ffff',
  '#00cccc',
  '#00ff00',
  '#00cc00',
  '#6bff6b',
  '#b5ff6b',
  '#ffffff',
  '#d9d9d9',
  '#808080',
  '#000000',
] as const

const vm$ = useVoraMolstar()

function getTargets() {
  const targets = (
    vm$.vm!.managers.interaction.anySelection
      ? vm$.vm!.plugin.managers.structure.hierarchy.selection.structures
      : vm$.vm!.plugin.managers.structure.hierarchy.current.structures
  )
    .filter((s) => vm$.vm!.plugin.state.data.cells.has(s.cell.transform.ref))
    .filter((s) =>
      vm$
        .vm!.managers.structure.entries.flatMap((e) => e.models)
        .filter((m) => m.modelVisible)
        .some((m) => m.structure.ref === s.cell.transform.ref),
    ) // included only

  return targets
}

function getSelection() {
  return vm$.vm!.managers.interaction.anySelection
    ? VoraSSQOperators.Intersect(
        StructureSelectionQueries.current,
        VoraStructureSelectionQueries.ProteinNucleic,
      )
    : VoraStructureSelectionQueries.ProteinNucleic
}

function getVoraProteinNucleicResidues() {
  const allProteinNucleicResidues = vm$
    .vm!.managers.structure.entries.flatMap((e) => e.models)
    .filter((m) => m.modelVisible) // included only
    .flatMap((m) => [
      ...m.protein.chains.values().toArray(),
      ...m.nucleic.chains.values().toArray(),
    ])
    .flatMap((c) => c.residues.values().toArray())

  return vm$.vm!.managers.interaction.anySelection
    ? allProteinNucleicResidues.filter((r) => r.selection.state !== 'none')
    : allProteinNucleicResidues
}

function off() {
  const residues = getVoraProteinNucleicResidues()
  if (residues.length === 0) return

  vm$.vm!.managers.camera.updateOnPaused((update) => {
    for (const r of residues) {
      r.deleteRepr(update, 'cartoon')
    }
  })
}

function on() {
  const residues = getVoraProteinNucleicResidues().filter(
    (r) => !r.representations.has('cartoon'),
  )
  if (residues.length === 0) return

  vm$.vm!.managers.camera.updateOnPaused(
    (update) => {
      for (const r of residues) {
        r.buildCartoonRepr(update)
      }
    },
    () => vm$.vm!.managers.structure.proteinNucleicCartoonReprAdded.next(),
  )
}

const [show, toggle] = useToggle()

const recentColors = useLocalStorage<
  {
    pinnded: boolean
    color: `#${string}`
  }[]
>('VGW_VORA_PROTEINNUCLEIC_RECENTCOLORS', [])

let changeColorDebounceTimeoutId: number | null = null
let changeColorAnimationFrame: number | null = null
function changeColor(hexStyle: `#${string}`) {
  const color = Color.fromHexStyle(hexStyle)

  if (changeColorAnimationFrame !== null) {
    cancelAnimationFrame(changeColorAnimationFrame)
    changeColorAnimationFrame = null
  }

  changeColorAnimationFrame = requestAnimationFrame(() => {
    changeColorAnimationFrame = null

    vm$.vm!.plugin.managers.structure.component.applyTheme(
      {
        action: { name: 'color', params: { color } },
        representations: ['cartoon'],
        selection: getSelection(),
      },
      getTargets(),
    )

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

function colorBySecondaryType() {
  console.log('TODO')
}
const alpha = useSubject(vm$.vm!.managers.structure.proteinNucleicReprAlpha)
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
    <IconButton
      preset="toolbar"
      category="custom"
      name="proteinNucleic"
      class="*:scale-[60%]"
      title="Cartoon"
      @click="on"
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
        @click="toggle(false)"
      />
      <div
        v-show="show"
        class="grid grid-cols-2 auto-rows-auto gap-x-1 gap-y-1 w-[500px] p-2 absolute right-0 top-full bg-[#7f6fd3]"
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
        <div class="row-span-2">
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
            name="Color by Secondary Type"
            class="mt-2.5 h-auto py-1 w-full bg-black/10 hover:bg-black/20 hover:active:bg-black/30 px-1 text-[14px] font-bold"
            @click="colorBySecondaryType"
          />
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
          </div>
        </div>
      </div>
    </div>

    <div class="group relative">
      <IconButton
        preset="toolbar"
        category="fluent"
        name="transparency-square-24-regular"
        title="Transparency Toggle (80% <-> 0%)"
        class="w-auto px-1 text-[22px]"
        :pressed="alpha !== 1"
        :class="{
          'bg-green-400! hover:bg-green-500! hover:active:bg-green-600!':
            alpha !== 1,
        }"
        @click="alpha === 1 ? (alpha = 0.2) : (alpha = 1)"
      />

      <div
        class="hidden group-hover:flex absolute w-[60px] left-0 top-full bg-[#7f6fd3] flex-col items-stretch"
      >
        <IconButton
          v-for="n of [0.8, 0.6, 0.4, 0.2]"
          :key="n"
          preset="toolbar"
          category="string"
          :name="`${100 - n * 100}%`"
          class="w-full noto-sans-kr text-[12px] font-extrabold"
          :class="{
            'bg-green-400! hover:bg-green-500! hover:active:bg-green-600!':
              alpha === n,
          }"
          :title="`Transparency ${100 - n * 100}%`"
          @click="alpha = n"
        />
      </div>
    </div>
  </ButtonGroup>
</template>
