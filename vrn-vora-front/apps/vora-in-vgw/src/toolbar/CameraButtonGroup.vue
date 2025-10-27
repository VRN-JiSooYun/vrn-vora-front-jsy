<script setup lang="ts">
import { ref } from 'vue'
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import { useSubscription } from '@vueuse/rxjs'

const vm$ = useVoraMolstar()

const autoFitEnabled = ref(false)
useSubscription(
  vm$.vm!.managers.interaction.selectionChanged.subscribe(() => {
    if (autoFitEnabled.value === false) return
    if (vm$.vm!.managers.interaction.anySelection === false) {
      vm$.vm?.managers.camera.reset()
      return
    }

    vm$.vm!.managers.camera.focusLoci(
      vm$
        .vm!.plugin.managers.structure.selection.entries.values()
        .map((e) => e.selection)
        .toArray(),
    )
  }),
)

function toCenter() {
  vm$.vm!.managers.camera.focusLoci([], { minRadius: 0 })
}

let lastLigandRef: string | null = null
function goNextLigand() {
  const ligands = vm$.vm!.managers.structure.entries.flatMap((e) =>
    e.models.flatMap((m) => m.ligand.chains.values().toArray()),
  )

  const lastLigandIndex = ligands.findIndex(
    (l) => l.component.ref === lastLigandRef,
  )

  const nextLigandRef =
    lastLigandIndex == null || lastLigandIndex === -1
      ? ligands[0]?.component.ref
      : lastLigandIndex + 1 >= ligands.length
        ? ligands[0]?.component.ref
        : ligands[lastLigandIndex + 1]?.component.ref

  // const nextLigand = ligands.find((l) => l.component.ref === nextLigandRef)

  if (nextLigandRef == null) {
    console.warn('No ligands found')
    return
  }

  vm$.vm!.managers.camera.focusObject({
    targets: [
      {
        targetRef: nextLigandRef,
        radius: 10,
      },
    ],
  })

  lastLigandRef = nextLigandRef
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
      @click="toCenter"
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
