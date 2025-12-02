<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import type { VoraMolstar } from '@vrn-vora-front/components-molstar'
import { useObservable } from '@vueuse/rxjs'
import TargetLabel from './TargetLabel.vue'
import BondLabel from './BondLabel.vue'
import InteractionLabel from './InteractionLabel.vue'

const props = defineProps<{
  vm: VoraMolstar
}>()

const highlightLabelChanged = useObservable(
  props.vm.managers.interaction.highlightLabelManager.highlightLabelChanged,
  {
    initialValue: { kind: 'empty-loci' } as const,
  },
)

// not working in pdb origin structures
// function displayFormalCharge(fc: number) {
//   return `${fc > 0 ? '+' : fc < 0 ? '-' : ''}${Math.abs(fc)}`
// }
</script>

<template>
  <section
    v-show="highlightLabelChanged.kind !== 'empty-loci'"
    class="absolute bottom-0 left-0 bg-black/75 text-yellow-400"
  >
    <TargetLabel
      v-if="highlightLabelChanged.kind === 'element-loci'"
      :label="highlightLabelChanged"
    />

    <BondLabel
      v-else-if="highlightLabelChanged.kind === 'bond-loci'"
      :label="highlightLabelChanged"
    />

    <InteractionLabel
      v-else-if="highlightLabelChanged.kind === 'structure-interactions'"
      :label="highlightLabelChanged"
    />
  </section>
</template>
