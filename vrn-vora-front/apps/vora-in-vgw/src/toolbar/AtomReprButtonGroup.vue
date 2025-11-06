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

  const update = vm$.vm!.plugin.state.data.build()
  for (const r of residues) {
    r.deleteRepr(update, 'line')
    r.deleteRepr(update, 'ball-and-stick')
    r.deleteRepr(update, 'spacefill')
  }
  update.commit()
}

function turnOnLine() {
  const residues = getResidues()
  if (residues.length === 0) return

  const update = vm$.vm!.plugin.state.data.build()
  for (const r of residues) {
    r.deleteRepr(update, 'ball-and-stick')
    r.deleteRepr(update, 'spacefill')
    r.buildLineRepr(update)
  }
  update.commit()
}

function turnOnStick() {
  const residues = getResidues()
  if (residues.length === 0) return

  const update = vm$.vm!.plugin.state.data.build()
  for (const r of residues) {
    r.deleteRepr(update, 'line')
    r.deleteRepr(update, 'ball-and-stick')
    r.deleteRepr(update, 'spacefill')
    r.buildStickRepr(update)
  }
  update.commit()
}

function turnOnBallAndStick() {
  const residues = getResidues()
  if (residues.length === 0) return

  const update = vm$.vm!.plugin.state.data.build()
  for (const r of residues) {
    r.deleteRepr(update, 'line')
    r.deleteRepr(update, 'ball-and-stick')
    r.deleteRepr(update, 'spacefill')
    r.buildBallAndStickRepr(update)
  }
  update.commit()
}

function turnOnCPK() {
  const residues = getResidues()
  if (residues.length === 0) return

  const update = vm$.vm!.plugin.state.data.build()
  for (const r of residues) {
    r.deleteRepr(update, 'line')
    r.deleteRepr(update, 'ball-and-stick')
    r.buildCPKRepr(update)
  }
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
    <IconButton
      preset="toolbar"
      category="custom"
      name="atomStick"
      class="*:scale-[65%]"
      title="Stick"
      @click="turnOnStick"
    />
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
