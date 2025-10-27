<script setup lang="ts">
import { ref } from 'vue'
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
const vm$ = useVoraMolstar()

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
    />
    <IconButton
      preset="toolbar"
      category="mdi"
      name="image-filter-center-focus"
      title="Focus"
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
