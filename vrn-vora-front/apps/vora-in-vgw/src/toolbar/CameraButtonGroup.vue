<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import { useSubject, useSubscription } from '@vueuse/rxjs'

const vm$ = useVoraMolstar()

const autoFitEnabled = useSubject(vm$.vm!.managers.camera.autofitEnabled)

useSubscription(
  vm$.vm!.managers.interaction.selectionChanged.subscribe(() => {
    if (autoFitEnabled.value === false) return
    if (vm$.vm!.managers.interaction.anySelection === false) return

    vm$.vm!.managers.camera.focusLoci(
      vm$
        .vm!.plugin.managers.structure.selection.entries.values()
        .map((e) => e.selection)
        .toArray(),
    )
  }),
)

let lastLigandRef: string | null = null
function goNextLigand() {
  const ligands = vm$.vm!.managers.structure.entries.flatMap((e) =>
    e.models
      .filter((m) => m.modelVisible)
      .flatMap((m) => m.ligand.chains.values().toArray()),
  )

  const lastLigandIndex = ligands.findIndex(
    (l) => l.component.ref === lastLigandRef,
  )

  const nextLigand =
    lastLigandIndex == null || lastLigandIndex === -1
      ? ligands[0]
      : lastLigandIndex + 1 >= ligands.length
        ? ligands[0]
        : ligands[lastLigandIndex + 1]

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
      category="mdi"
      name="fit-to-screen-outline"
      title="Auto Fit"
      :pressed="autoFitEnabled"
      @click="autoFitEnabled = !autoFitEnabled"
    />
    <IconButton
      preset="toolbar"
      category="mdi"
      name="image-filter-center-focus"
      title="Focus"
      @click="vm$.vm?.managers.interaction.toCenter()"
    />
    <IconButton
      class="text-2xl"
      preset="toolbar"
      category="mdi"
      name="alpha-l"
      title="Next Ligand"
      @click="goNextLigand"
    />
  </ButtonGroup>
</template>
