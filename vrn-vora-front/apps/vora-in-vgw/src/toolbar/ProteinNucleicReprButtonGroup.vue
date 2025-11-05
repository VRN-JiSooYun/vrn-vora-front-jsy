<script setup lang="ts">
import { ref, watch } from 'vue'
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { Color } from 'molstar/lib/mol-util/color'
import {
  VoraSSQOperators,
  VoraStructureSelectionQueries,
} from '@vrn-vora-front/components-molstar'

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

  const update = vm$.vm!.plugin.state.data.build()
  for (const r of residues) r.deleteRepr(update, 'cartoon')
  update.commit()
}

function on() {
  const residues = getVoraProteinNucleicResidues().filter(
    (r) => !r.representations.has('cartoon'),
  )
  if (residues.length === 0) return

  const update = vm$.vm!.plugin.state.data.build()
  for (const r of residues) r.buildCartoonRepr(update)
  update.commit()
}

let changeColorAnimationFrame: number | null = null
function changeColor(event: InputEvent) {
  const input = event.target as HTMLInputElement
  const color = Color.fromHexStyle(input.value)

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
  })
}

function resetColor() {
  vm$.vm!.plugin.managers.structure.component.applyTheme(
    {
      action: {
        name: 'resetColor',
        params: {},
      },
      representations: ['cartoon'],
      selection: getSelection(),
    },
    getTargets(),
  )
}

const alpha = ref(1)

watch([alpha, () => vm$.entries], () => {
  setAllCartoonsTransparency(alpha.value)
})

/**
 *
 * @param value 0 to 1
 */
function setAllCartoonsTransparency(alpha: number) {
  const exists =
    vm$.vm!.plugin.managers.structure.hierarchy.current.structures.filter((s) =>
      vm$.vm!.plugin.state.data.cells.has(s.cell.transform.ref),
    )

  vm$.vm!.plugin.managers.structure.component.applyTheme(
    {
      action: {
        name: 'transparency',
        params: {
          value: 1 - alpha,
        },
      },
      representations: ['cartoon'],
      selection: VoraStructureSelectionQueries.ProteinNucleic, // only protein
    },
    exists,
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
      />

      <div
        class="hidden group-hover:flex absolute left-0 top-full bg-[#7f6fd3] flex-col items-stretch"
      >
        <input
          type="color"
          @input="changeColor"
        />
        <IconButton
          preset="default"
          category="string"
          name="Reset"
          class="w-auto px-1 text-[14px] font-bold"
          @click="resetColor"
        />
      </div>
    </div>

    <div class="group relative">
      <IconButton
        preset="toolbar"
        category="fluent"
        name="transparency-square-24-regular"
        title="Transparency"
        class="w-auto px-1 text-[22px]"
        :pressed="alpha !== 1"
        :class="{
          'bg-green-400! hover:bg-green-500! hover:active:bg-green-600!':
            alpha !== 1,
        }"
        @click="alpha = 1"
      >
        <span
          v-if="alpha !== 1"
          class="ml-1 text-[12px] font-extrabold"
        >
          {{ Math.ceil((1 - alpha) * 100) }}%
        </span>
      </IconButton>

      <div
        class="hidden group-hover:flex absolute w-[60px] left-0 top-full bg-[#7f6fd3] flex-col items-stretch"
      >
        <IconButton
          v-for="n in 4"
          :key="n"
          preset="toolbar"
          category="string"
          :name="`${n * 20}%`"
          class="w-full noto-sans-kr text-[12px] font-extrabold"
          :title="`Transparency ${n * 20}%`"
          @click="alpha = 1 - (n * 20) / 100"
        />
      </div>
    </div>
  </ButtonGroup>
</template>
