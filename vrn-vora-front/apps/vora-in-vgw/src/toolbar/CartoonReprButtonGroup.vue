<script setup lang="ts">
import { ref, watch } from 'vue'
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'

const vm$ = useVoraMolstar()

const alpha = ref(0.4)

// watch([alpha, () => vm$.entries], () => {
//   setAllCartoonsTransparency(alpha.value)
// })

/**
 *
 * @param value 0 to 1
 */
function setAllCartoonsTransparency(alpha: number) {
  console.log(vm$.vm!.plugin.managers.structure.hierarchy.current.structures)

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
    vm$.vm!.plugin.managers.structure.hierarchy.current.structures,
  )
}
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="codicon"
      name="circle-large-filled"
      title="Off"
    />
    <IconButton
      preset="toolbar"
      category="codicon"
      name="circle-large-filled"
      title="Ribbon"
    />
    <IconButton
      preset="toolbar"
      category="codicon"
      name="circle-large-filled"
      title="?????"
    />
    <IconButton
      preset="toolbar"
      category="fluent"
      name="color-24-regular"
      title="Color"
    />
    <IconButton
      preset="toolbar"
      category="fluent"
      name="transparency-square-24-regular"
      title="Transparency"
    />
  </ButtonGroup>
</template>
