<script setup lang="ts">
import type { InteractionLabel } from '@vrn-vora-front/components-molstar'
import TargetLabel from './TargetLabel.vue'
defineProps<{
  label: InteractionLabel
}>()
</script>

<template>
  <div class="flex flex-col divide-y divide-white/50">
    <div
      class="px-2 py-1 capitalize font-extrabold interation-kind"
      :class="[label.info.kind]"
    >
      {{ label.info.kind }}
    </div>
    <TargetLabel
      v-for="(e, i) of label.pair"
      :key="i"
      :label="e"
    />
  </div>
</template>

<style scoped>
/* color from `src/structure/interaction/Params.ts` */
.interation-kind {
  color: white;

  &.ionic {
    color: #ff2eff;
  }
  &.pi-stacking {
    color: #06c5ff;
  }
  &.cation-pi {
    color: #468c00;
  }
  &.halogen-bond {
    color: #aa00ff;
  }
  &.hydrogen-bond {
    color: #ffff00;
  }
  &.metal-coordination {
    color: #708090;
  }
}
</style>
