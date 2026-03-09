<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import { useSubject } from '@vueuse/rxjs'

const vm$ = useVoraMolstar()

const autoFitEnabled = useSubject(vm$.vm!.managers.camera.autofitEnabled)

let lastLigandRef: string | null = null
function goNextLigand() {
  const residues = vm$.vm!.managers.structure.entries.flatMap((e) =>
    e.models
      .filter((m) => m.modelVisible)
      .flatMap((m) =>
        m.ligand.chains
          .values()
          .flatMap((chain) => chain.residues)
          .toArray(),
      ),
  )

  const lastLigandIndex = residues.findIndex(
    (l) => l.component.ref === lastLigandRef,
  )

  const nextLigand =
    lastLigandIndex == null || lastLigandIndex === -1
      ? residues[0]
      : lastLigandIndex + 1 >= residues.length
        ? residues[0]
        : residues[lastLigandIndex + 1]

  if (nextLigand == null) {
    console.warn('No ligands found')
    return
  }

  if (autoFitEnabled.value) {
    vm$.vm!.managers.camera.focusObject({
      targets: [
        {
          targetRef: nextLigand.component.ref,
          radius: 10,
        },
      ],
    })
  } else {
    vm$.vm!.managers.camera.center(nextLigand.component)
  }

  lastLigandRef = nextLigand.component.ref
}
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="string"
      :name="'Auto\nFit'"
      title="Auto Fit"
      :pressed="autoFitEnabled"
      class="w-auto px-2 noto-sans-kr text-[11px] font-extrabold [&>span]:whitespace-pre-line [&>span]:leading-[12px] [&>span]:text-center"
      :class="{
        'bg-green-400! hover:bg-green-500! hover:active:bg-green-600!':
          autoFitEnabled,
      }"
      @click="autoFitEnabled = !autoFitEnabled"
    />
    <IconButton
      preset="toolbar"
      category="custom"
      name="focus"
      title="Focus"
      class="*:scale-75"
      @click="vm$.vm?.managers.interaction.toCenter()"
    />
    <IconButton
      preset="toolbar"
      category="custom"
      name="nextLigand"
      title="Next Ligand"
      class="*:scale-75"
      @click="goNextLigand"
    />
  </ButtonGroup>
</template>
