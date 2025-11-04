<script setup lang="ts">
import { ref, watch } from 'vue'
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { Color } from 'molstar/lib/mol-util/color'
import { VoraStructureSelectionQueries } from '@vrn-vora-front/components-molstar'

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
    ? VoraStructureSelectionQueries.CurrentProtein
    : StructureSelectionQueries.protein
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
      selection: StructureSelectionQueries.protein, // only protein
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
      :disabled="true"
    />
    <IconButton
      preset="toolbar"
      category="custom"
      name="proteinCartoon"
      class="*:scale-[60%]"
      title="Ribbon"
      :disabled="true"
    />
    <IconButton
      preset="toolbar"
      category="custom"
      name="proteinNucleicAcid"
      class="*:scale-[60%]"
      title="?????"
      :disabled="true"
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
      >
        <span
          v-if="alpha !== 1"
          class="ml-1 text-[12px] font-extrabold"
        >
          {{ Math.floor(alpha * 100) }}%
        </span>
      </IconButton>

      <div
        class="hidden group-hover:flex absolute w-[60px] left-0 top-full bg-[#7f6fd3] flex-col items-stretch"
      >
        <IconButton
          v-for="n in 5"
          :key="n"
          preset="toolbar"
          category="string"
          :name="`${n * 20}%`"
          class="w-full noto-sans-kr text-[12px] font-extrabold"
          :title="`Transparency ${n * 20}%`"
          @click="alpha = (n * 20) / 100"
        />
      </div>
    </div>
  </ButtonGroup>
</template>
