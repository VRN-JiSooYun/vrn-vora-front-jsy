<script setup lang="ts">
import { ref, watch } from 'vue'
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'

const vm$ = useVoraMolstar()

const alpha = ref(0.4)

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
      selection: StructureSelectionQueries.all,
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
    <IconButton
      preset="toolbar"
      category="fluent"
      name="color-24-filled"
      title="Color"
      class="text-[22px]"
    />
    <!-- TODO display current alpha -->
    <IconButton
      preset="toolbar"
      category="fluent"
      name="transparency-square-24-regular"
      title="Transparency"
      class="text-[22px]"
    />
  </ButtonGroup>
</template>
