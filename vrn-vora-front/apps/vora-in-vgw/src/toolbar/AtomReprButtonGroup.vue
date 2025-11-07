<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import { Color } from 'molstar/lib/mol-util/color'
import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'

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
    ? StructureSelectionQueries.current
    : StructureSelectionQueries.all
}

function getResidues() {
  const allResidues = vm$
    .vm!.managers.structure.entries.flatMap((e) => e.models)
    .filter((m) => m.modelVisible) // included only
    .flatMap((m) => [
      ...m.protein.chains.values().toArray(),
      ...m.nucleic.chains.values().toArray(),
      ...m.ligand.chains.values().toArray(),
      ...m.lipid.chains.values().toArray(),
      ...m.ion.chains.values().toArray(),
      ...m.water.chains.values().toArray(),
    ])
    .flatMap((c) => c.residues.values().toArray())

  return vm$.vm!.managers.interaction.anySelection
    ? allResidues.filter((r) => r.selection.state !== 'none')
    : allResidues
}

function off() {
  const residues = getResidues()
  if (residues.length === 0) return

  vm$.vm!.managers.camera.updateOnPaused((update) => {
    for (const r of residues) {
      r.deleteRepr(update, 'line')
      r.deleteRepr(update, 'ball-and-stick')
      r.deleteRepr(update, 'spacefill')
    }
  })
}

function turnOnLine() {
  const residues = getResidues()
  if (residues.length === 0) return

  vm$.vm!.managers.camera.updateOnPaused((update) => {
    for (const r of residues) {
      r.buildLineRepr(update)
    }
  })
}

function turnOnStick(
  thickness: 'very-thin' | 'thin' | 'medium' | 'thick' | 'very-thick',
) {
  const residues = getResidues()
  if (residues.length === 0) return

  return vm$.vm!.managers.camera.updateOnPaused((update) => {
    for (const r of residues) {
      r.buildStickRepr(update, thickness)
    }
  })
}

function turnOnBallAndStick() {
  const residues = getResidues()
  if (residues.length === 0) return

  vm$.vm!.managers.camera.updateOnPaused((update) => {
    for (const r of residues) {
      r.buildBallAndStickRepr(update)
    }
  })
}

function turnOnCPK() {
  const residues = getResidues()
  if (residues.length === 0) return

  vm$.vm!.managers.camera.updateOnPaused((update) => {
    for (const r of residues) {
      r.buildCPKRepr(update)
    }
  })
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
        representations: ['line', 'ball-and-stick', 'spacefill'],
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
      representations: ['line', 'ball-and-stick', 'spacefill'],
      selection: getSelection(),
    },
    getTargets(),
  )
}

defineExpose({
  turnOnStick,
})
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
        class="hidden group-hover:flex absolute left-0 top-full bg-[#7f6fd3] flex-col items-stretch"
      >
        <IconButton
          preset="toolbar"
          category="custom"
          name="atomStick"
          title="Stick VeryThin"
          class="*:scale-[40%]"
          @click="turnOnStick('very-thin')"
        />
        <IconButton
          preset="toolbar"
          category="custom"
          name="atomStick"
          title="Stick Thin"
          class="*:scale-[48%]"
          @click="turnOnStick('thin')"
        />
        <IconButton
          preset="toolbar"
          category="custom"
          name="atomStick"
          title="Stick Medium"
          class="*:scale-[65%]"
          @click="turnOnStick('medium')"
        />
        <IconButton
          preset="toolbar"
          category="custom"
          name="atomStick"
          title="Stick Thick"
          class="*:scale-[72%]"
          @click="turnOnStick('thick')"
        />
        <IconButton
          preset="toolbar"
          category="custom"
          name="atomStick"
          title="Stick VeryThick"
          class="*:scale-[80%]"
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
  </ButtonGroup>
</template>
