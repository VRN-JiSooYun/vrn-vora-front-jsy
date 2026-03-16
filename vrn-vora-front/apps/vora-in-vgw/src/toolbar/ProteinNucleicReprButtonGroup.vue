<script setup lang="ts">
import { nextTick, onScopeDispose } from 'vue'
import {
  ButtonGroup,
  IconButton,
  ColorPicker,
} from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { Color } from 'molstar/lib/mol-util/color'
import {
  BasicColors,
  VoraSSQOperators,
  VoraStructureSelectionQueries,
} from '@vrn-vora-front/components-molstar'
import { useSubject } from '@vueuse/rxjs'
import { useLocalStorage, useToggle } from '@vueuse/core'

const vm$ = useVoraMolstar()
const proteinNucleicRepresentationTypes = ['cartoon']

async function reapplyDeletedMaskForIncludedModels() {
  for (const model of vm$.includedModels) {
    await model.reapplyDeletedMaskTheme()
  }
}

function togglePolymerGap() {
  vm$.polymerGapVisible = !vm$.polymerGapVisible

  // rebuildDefaultRepr 후 투명도 theme이 캐시로 인해 재적용되지 않는 문제를 방지.
  // alpha가 1이 아닌 경우(투명도 적용 상태) alpha를 강제로 재emit하여 투명도를 재적용한다.
  const currentAlpha = vm$.vm!.managers.structure.proteinNucleicReprAlpha.value
  if (currentAlpha !== 1) {
    vm$.vm!.managers.structure.proteinNucleicReprAlpha.next(1)
    vm$.vm!.managers.structure.proteinNucleicReprAlpha.next(currentAlpha)
  }
}

function getTargets() {
  const targets = (
    vm$.vm!.managers.interaction.anySelection.value
      ? vm$.vm!.plugin.managers.structure.hierarchy.selection.structures
      : vm$.vm!.plugin.managers.structure.hierarchy.current.structures
  )
    .filter((s) => vm$.vm!.plugin.state.data.cells.has(s.cell.transform.ref))
    .filter((s) =>
      vm$.includedModels.some((m) => m.structure.ref === s.cell.transform.ref),
    )

  return targets
}

function getSelection() {
  return vm$.vm!.managers.interaction.anySelection.value
    ? VoraSSQOperators.Intersect(
        StructureSelectionQueries.current,
        VoraStructureSelectionQueries.ProteinNucleic,
      )
    : VoraStructureSelectionQueries.ProteinNucleic
}

function getVoraProteinNucleicResidues() {
  const allProteinNucleicResidues = vm$.includedModels
    .flatMap((m) => [
      ...m.protein.chains.values().toArray(),
      ...m.nucleic.chains.values().toArray(),
    ])
    .flatMap((c) => c.residues.values().toArray())
    .filter((r) => !r.model.isResidueDeleted(r.residue))

  return vm$.vm!.managers.interaction.anySelection.value
    ? allProteinNucleicResidues.filter((r) => r.selection.state !== 'none')
    : allProteinNucleicResidues
}

function groupResiduesByModel(
  residues: ReturnType<typeof getVoraProteinNucleicResidues>,
) {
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
  return residuesByModel
}

function getPolymerColorTargetModels() {
  if (!vm$.vm!.managers.interaction.anySelection.value) {
    return vm$.includedModels.filter(
      (model) =>
        model.protein.chains.size > 0 ||
        model.nucleic.chains.size > 0,
    )
  }
  return vm$.includedModels.filter((model) => model.selection.state !== 'none')
}

function getPolymerTargetDetail() {
  const targetModels = getPolymerColorTargetModels()
  const scope = vm$.vm!.managers.interaction.anySelection.value
    ? 'selected protein/nucleic residues'
    : 'all visible protein/nucleic'

  if (targetModels.length === 0) return scope
  if (targetModels.length === 1) return `${targetModels[0]!.label} / ${scope}`
  return `${targetModels[0]!.label} +${targetModels.length - 1} more / ${scope}`
}

async function waitForBusyPaint() {
  await nextTick()
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => resolve())
  })
}

async function off() {
  // Hide cartoon on current selection scope.
  await vm$.vm!.plugin.managers.structure.component.applyTheme(
    {
      action: { name: 'transparency', params: { value: 1 } },
      representations: proteinNucleicRepresentationTypes,
      selection: getSelection(),
    },
    getTargets(),
  )

  // Keep legacy per-residue cartoon refs compatible when they already exist.
  for (const r of getVoraProteinNucleicResidues()) r.offRepr('cartoon')
  await reapplyDeletedMaskForIncludedModels()
}

async function on() {
  // Show cartoon on current selection scope.
  await vm$.vm!.plugin.managers.structure.component.applyTheme(
    {
      action: { name: 'transparency', params: { value: 0 } },
      representations: proteinNucleicRepresentationTypes,
      selection: getSelection(),
    },
    getTargets(),
  )

  const residues = getVoraProteinNucleicResidues()
  if (residues.length === 0) return

  // Keep legacy residue-level cartoon representations compatible.
  vm$.vm!.managers.camera.updateOnPaused((update) => {
    const hasCartoons = []
    const noCartoons = []
    for (const r of residues) {
      if (r.hasRepr('cartoon')) hasCartoons.push(r)
      else noCartoons.push(r)
    }

    for (const r of hasCartoons) {
      const repr = r.getRepr('cartoon')!
      vm$.vm!.plugin.state.data.updateCellState(repr.ref, { isHidden: false })
    }
    for (const r of noCartoons) r.buildCartoonRepr(update)
  })
  await reapplyDeletedMaskForIncludedModels()
}

const [show, toggle] = useToggle()
function offColorDialog() {
  vm$.vm?.managers.interaction.reapplySelectionMarks()
  toggle(false)
}

const recentColors = useLocalStorage<
  {
    pinnded: boolean
    color: `#${string}`
  }[]
>('VGW_VORA_PROTEINNUCLEIC_RECENTCOLORS', [])

let changeColorDebounceTimeoutId: number | null = null
let changeColorAnimationFrame: number | null = null
let pendingPolymerColorHistoryCommit:
  | {
      beforeStates: {
        ref: string
        label: string
        signature: string
        polymerCartoonColors: ReturnType<
          (typeof vm$.includedModels)[number]['capturePolymerCartoonColorHistorySnapshot']
        >
      }[]
    }
  | null = null

async function flushPendingPolymerColorHistoryCommit() {
  if (pendingPolymerColorHistoryCommit == null) return
  if (changeColorDebounceTimeoutId != null) {
    clearTimeout(changeColorDebounceTimeoutId)
    changeColorDebounceTimeoutId = null
  }

  const pending = pendingPolymerColorHistoryCommit
  pendingPolymerColorHistoryCommit = null
  vm$.pushPolymerCartoonColorSessionHistory(
    'Protein/Nucleic 색상 변경',
    pending.beforeStates,
    {
      detail: getPolymerTargetDetail(),
    },
  )
}

const unregisterBeforeHistoryAction = vm$.registerBeforeHistoryAction(() =>
  flushPendingPolymerColorHistoryCommit(),
)
onScopeDispose(() => {
  unregisterBeforeHistoryAction()
})

function changeColor(hexStyle: `#${string}`) {
  if (changeColorAnimationFrame !== null) {
    cancelAnimationFrame(changeColorAnimationFrame)
    changeColorAnimationFrame = null
  }

  changeColorAnimationFrame = requestAnimationFrame(async () => {
    changeColorAnimationFrame = null
    const endBusy = vm$.beginIncludeBusy()

    try {
      await waitForBusyPaint()
      const targetModels = getPolymerColorTargetModels()
      if (targetModels.length === 0) return

      const isAllSelection = !vm$.vm!.managers.interaction.anySelection.value
      const residues = isAllSelection ? [] : getVoraProteinNucleicResidues()
      const residuesByModel = isAllSelection
        ? undefined
        : groupResiduesByModel(residues)
      const beforeStates =
        pendingPolymerColorHistoryCommit?.beforeStates ??
        targetModels.map((model) => ({
          ref: model.model.ref,
          label: model.label,
          signature: model.capturePolymerCartoonColorHistorySignature(),
          polymerCartoonColors: model.capturePolymerCartoonColorHistorySnapshot(),
        }))

      const color = Color.fromHexStyle(hexStyle)
      if (isAllSelection) {
        for (const model of targetModels) {
          await model.applyAllVisiblePolymerCartoonColor(hexStyle)
        }
      } else {
        await vm$.vm!.plugin.managers.structure.component.applyTheme(
          {
            action: { name: 'color', params: { color } },
            representations: proteinNucleicRepresentationTypes,
            selection: getSelection(),
          },
          getTargets(),
        )
      }

      for (const model of targetModels) {
        if (isAllSelection) {
          model.rememberAllVisiblePolymerCartoonColor(hexStyle)
          continue
        }
        const modelResidues = residuesByModel?.get(model)
        if (modelResidues == null) continue
        model.rememberPolymerCartoonColor(modelResidues, hexStyle)
      }

      vm$.vm?.managers.interaction.clearEveryMarks()

      if (changeColorDebounceTimeoutId) clearTimeout(changeColorDebounceTimeoutId)

      pendingPolymerColorHistoryCommit = {
        beforeStates,
      }

      changeColorDebounceTimeoutId = setTimeout(() => {
        void flushPendingPolymerColorHistoryCommit().finally(() => {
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
        })
      }, 200)
    } finally {
      endBusy()
    }
  })
}

async function colorBySecondaryType() {
  const targetModels = getPolymerColorTargetModels()
  if (targetModels.length === 0) return

  const endBusy = vm$.beginIncludeBusy()
  try {
    await waitForBusyPaint()
    await flushPendingPolymerColorHistoryCommit()

    const isAllSelection = !vm$.vm!.managers.interaction.anySelection.value
    const residues = getVoraProteinNucleicResidues()
    if (!isAllSelection && residues.length === 0) return

    const residuesByModel = groupResiduesByModel(residues)
    const beforeStates = targetModels.map((model) => ({
      ref: model.model.ref,
      label: model.label,
      signature: model.capturePolymerCartoonColorHistorySignature(),
      polymerCartoonColors: model.capturePolymerCartoonColorHistorySnapshot(),
    }))

    if (isAllSelection) {
      for (const model of targetModels) {
        await model.applyAllVisiblePolymerCartoonSecondary()
      }
    } else {
      await vm$.vm!.plugin.managers.structure.component.applyTheme(
        {
          action: { name: 'resetColor', params: {} },
          representations: proteinNucleicRepresentationTypes,
          selection: getSelection(),
        },
        getTargets(),
      )

      await new Promise<void>((resolve) => {
        vm$.vm!.managers.camera.updateOnPaused(
          (update) => {
            for (const r of residues) {
              r.buildCartoonSecondaryStructureRepr(update)
            }
          },
          () => {
            vm$.vm!.managers.structure.proteinNucleicCartoonReprAdded.next()
            vm$.vm?.managers.interaction.clearEveryMarks()
            resolve()
          },
        )
      })
    }

    for (const model of targetModels) {
      if (isAllSelection) {
        model.rememberAllVisiblePolymerCartoonSecondary()
        continue
      }
      const modelResidues = residuesByModel.get(model)
      if (modelResidues == null) continue
      model.rememberPolymerCartoonSecondary(modelResidues)
    }

    vm$.pushPolymerCartoonColorSessionHistory(
      'Protein/Nucleic 색상 변경',
      beforeStates,
      {
        detail: getPolymerTargetDetail(),
      },
    )
  } finally {
    endBusy()
  }
}
const alpha = useSubject(vm$.vm!.managers.structure.proteinNucleicReprAlpha)
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="string"
      name="Off"
      class="noto-sans-kr text-[13px] font-extrabold"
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
            name="Color by Secondary Type"
            class="mt-2.5 h-auto py-1 w-full bg-black/10 hover:bg-black/20 hover:active:bg-black/30 px-1 text-[14px] font-bold"
            @click="colorBySecondaryType"
          />
        </div>
      </div>
    </div>

    <div class="group relative">
      <IconButton
        preset="toolbar"
        category="fluent"
        name="transparency-square-24-regular"
        title="Transparency Toggle (80% <-> 0%)"
        :pressed="alpha !== 1"
        class="w-auto px-1 text-[22px]"
        :class="{
          'bg-green-400! hover:bg-green-500! hover:active:bg-green-600!':
            alpha !== 1,
        }"
        @click="alpha === 1 ? (alpha = 0.2) : (alpha = 1)"
      />

      <div
        class="hidden group-hover:z-1 group-hover:flex absolute w-[60px] left-0 top-full bg-[#7f6fd3] flex-col items-stretch"
      >
        <IconButton
          v-for="n of [0.8, 0.6, 0.4, 0.2]"
          :key="n"
          preset="toolbar"
          category="string"
          :name="`${100 - n * 100}%`"
          class="w-full noto-sans-kr text-[13px] font-extrabold"
          :class="{
            'bg-green-400! hover:bg-green-500! hover:active:bg-green-600!':
              alpha === n,
          }"
          :title="`Transparency ${100 - n * 100}%`"
          @click="alpha = n"
        />
      </div>
    </div>
    <IconButton
      preset="toolbar"
      category="string"
      name="Missing"
      title="Polymer Gap (dashed link) On/Off"
      class="w-auto px-2 noto-sans-kr text-[13px] font-extrabold"
      :class="{
        'bg-green-400! hover:bg-green-500! hover:active:bg-green-600!':
          vm$.polymerGapVisible,
      }"
      :pressed="vm$.polymerGapVisible"
      @click="togglePolymerGap"
    />
  </ButtonGroup>
</template>
