<script setup lang="ts">
import type { BondLabel } from '@vrn-vora-front/components-molstar'
defineProps<{
  label: BondLabel
}>()
</script>

<template>
  <div class="flex flex-col divide-y divide-white/50">
    <div
      v-for="e of label.pair"
      :key="e.atom.id"
      class="px-3 py-1.5 flex flex-row gap-2 items-end justify-between"
    >
      <div class="mr-1 min-w-20">
        <span class="text-3xl font-bold mr-2">
          {{ e.atom.typeSymbol }}
        </span>
        <span class="value">{{ e.atom.authAtomId }}</span>
      </div>

      <div class="divider"></div>

      <div class="flex flex-row items-end gap-2">
        <div class="flex flex-col items-center min-w-10">
          <div class="value">{{ e.atom.id }}</div>
          <div class="label">ATOM</div>
        </div>

        <div class="flex flex-col items-center min-w-16">
          <div class="value">
            {{ e.residue.labelCompId }} {{ e.residue.authSeqId }}
          </div>
          <div class="label">RESIDUE</div>
        </div>

        <div class="flex flex-col items-center">
          <div class="value">{{ e.chain }}</div>
          <div class="label">CHAIN</div>
        </div>

        <div class="flex flex-col items-center">
          <div class="value max-w-24 truncate">
            {{ e.entryName }}
          </div>
          <div class="label">ENTRY</div>
        </div>

        <!-- show formal charge when parsing pdb with pdbx_formal_charge available -->
        <!-- <div class="divider"></div>
          <div class="flex flex-col items-center">
            <div class="value"> {{ displayFormalCharge(e.formalCharge) }}</div>
            <div class="label">FORMAL CHARGE</div>
          </div> -->

        <div class="divider"></div>

        <div class="flex flex-col items-center min-w-14">
          <div class="value">{{ e.atom.x.toFixed(3) }}</div>
          <div class="label">X <span class="ml-1">(Å)</span></div>
        </div>

        <div class="flex flex-col items-center min-w-14">
          <div class="value">{{ e.atom.y.toFixed(3) }}</div>
          <div class="label">Y <span class="ml-1">(Å)</span></div>
        </div>

        <div class="flex flex-col items-center min-w-14">
          <div class="value">{{ e.atom.z.toFixed(3) }}</div>
          <div class="label">Z <span class="ml-1">(Å)</span></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@reference "tailwindcss";

.divider {
  @apply mx-2 my-1 w-0 self-stretch border-l border-white;
}

.value {
  @apply text-[14px];
}

.label {
  @apply text-[10px] text-gray-300 font-bold;
}
</style>
