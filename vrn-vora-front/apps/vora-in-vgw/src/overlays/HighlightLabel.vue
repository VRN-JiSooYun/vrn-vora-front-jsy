<script setup lang="ts">
import type { VoraMolstar } from '@vrn-vora-front/components-molstar'
import { useObservable } from '@vueuse/rxjs'

const props = defineProps<{
  vm: VoraMolstar
}>()

const highlightLabelChanged = useObservable(
  props.vm.managers.interaction.highlightLabelChanged,
  {
    initialValue: { kind: 'empty-loci' } as const,
  },
)

function displayFormalCharge(fc: number) {
  return `${fc > 0 ? '+' : fc < 0 ? '-' : ''}${Math.abs(fc)}`
}
</script>

<template>
  <section
    v-show="highlightLabelChanged.kind !== 'empty-loci'"
    class="absolute bottom-0 left-0 bg-black/75 text-yellow-400"
  >
    <div
      v-if="highlightLabelChanged.kind === 'element-loci'"
      class="px-3 py-1.5 flex flex-row gap-2 items-end justify-between"
    >
      <div class="mr-1 min-w-20">
        <span class="text-3xl font-bold mr-2">
          {{ highlightLabelChanged.atom?.typeSymbol ?? ' ' }}
        </span>
        <span class="value">
          {{ highlightLabelChanged.atom?.authAtomId ?? ' ' }}
        </span>
      </div>

      <div class="divider"></div>

      <div class="flex flex-row items-end gap-2">
        <div class="flex flex-col items-center min-w-10">
          <div class="value">
            {{ highlightLabelChanged.atom?.id ?? '' }}
          </div>
          <div class="label">ATOM</div>
        </div>

        <div class="flex flex-col items-center min-w-16">
          <div class="value">
            {{ highlightLabelChanged.residue.labelCompId }}
            {{ highlightLabelChanged.residue.authSeqId }}
          </div>
          <div class="label">RESIDUE</div>
        </div>

        <div class="flex flex-col items-center">
          <div class="value">{{ highlightLabelChanged.chain }}</div>
          <div class="label">CHAIN</div>
        </div>

        <div class="flex flex-col items-center">
          <div class="value max-w-24 truncate">
            {{ highlightLabelChanged.entryName }}
          </div>
          <div class="label">ENTRY</div>
        </div>

        <!-- show formal charge when parsing pdb with pdbx_formal_charge available -->
        <!-- <div class="divider"></div>
        <div class="flex flex-col items-center">
          <div class="value"> {{ displayFormalCharge(highlightLabelChanged.formalCharge) }}</div>
          <div class="label">FORMAL CHARGE</div>
        </div> -->

        <div class="divider"></div>

        <div class="flex flex-col items-center min-w-14">
          <div class="value">
            {{ highlightLabelChanged.atom?.x.toFixed(3) ?? ' ' }}
          </div>
          <div class="label">X <span class="ml-1">(Å)</span></div>
        </div>

        <div class="flex flex-col items-center min-w-14">
          <div class="value">
            {{ highlightLabelChanged.atom?.y.toFixed(3) ?? ' ' }}
          </div>
          <div class="label">Y <span class="ml-1">(Å)</span></div>
        </div>

        <div class="flex flex-col items-center min-w-14">
          <div class="value">
            {{ highlightLabelChanged.atom?.z.toFixed(3) ?? ' ' }}
          </div>
          <div class="label">Z <span class="ml-1">(Å)</span></div>
        </div>
      </div>
    </div>
    <div
      v-else-if="highlightLabelChanged.kind === 'bond-loci'"
      class="flex flex-col divide-y divide-white/50"
    >
      <div
        v-for="e of highlightLabelChanged.pair"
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
  </section>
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
