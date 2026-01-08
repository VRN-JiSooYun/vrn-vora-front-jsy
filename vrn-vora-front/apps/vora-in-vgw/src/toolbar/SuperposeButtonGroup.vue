<script setup lang="ts">
import { computed } from 'vue'
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { superposeClient } from '../clients/SuperposeClient'
import { useVoraMolstar } from '../voramolstar/store'
import { computedObservable } from '../utils/composable/rxjs'
import { Mat4 } from 'molstar/lib/mol-math/linear-algebra'

const vm$ = useVoraMolstar()
const vm = vm$.vm!

// const anySelection = useSubject(vm.managers.interaction.anySelection)
const stats = computedObservable(
  vm.managers.interaction.selectionChanged,
  () => vm.plugin.managers.structure.selection.stats,
)
const includedPdbCifModelCount = computedObservable(
  vm.managers.structure.changed,
  () =>
    vm.managers.structure.entriesIsPdbOrCif
      .flatMap((e) => e.models)
      .filter((m) => m.modelVisible).length,
)

const isAlignToAble = computed(
  () => stats.value.structureCount === 1 && includedPdbCifModelCount.value > 1,
)

async function alignTo() {
  const reference = vm.managers.structure.entriesIsPdbOrCif
    .flatMap((e) => e.models)
    .filter((m) => m.selection.state !== 'none')
    .map((model) => ({
      model,
      file: vm.managers.structure.exportToCif('reference', [model.structure]),
    }))
    .at(0)!

  const mobiles = vm.managers.structure.entriesIsPdbOrCif
    .flatMap((e) => e.models)
    .filter((m) => m.modelVisible && m !== reference.model)
    .map((model, index) => ({
      model,
      file: vm.managers.structure.exportToCif(`mobile_${index + 1}`, [
        model.structure,
      ]),
    }))

  // order is retained
  const mobilesWithMatrix = await superposeClient.alignTo(
    reference.file,
    mobiles.map((m) => m.file),
  )

  for (const [index, mobile] of mobiles.entries()) {
    const { matrix: m } = mobilesWithMatrix[index]!

    const transformMatrix = Mat4.fromArray(
      Mat4(),
      // prettier-ignore
      [
        m[0], m[4], m[8], m[12],
        m[1], m[5], m[9], m[13],
        m[2], m[6], m[10], m[14],
        m[3], m[7], m[11], m[15],
      ] as number[],
      0,
    )

    await mobile.model.transform(transformMatrix)
  }

  vm.managers.interaction.clearSelections()
}
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="fluent"
      name="stack-24-filled"
      title="Align To"
      :disabled="!isAlignToAble"
      @click="alignTo"
    />
  </ButtonGroup>
</template>
