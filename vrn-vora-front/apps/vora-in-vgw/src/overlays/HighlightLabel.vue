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
</script>

<template>
  <section
    v-show="highlightLabelChanged.kind !== 'empty-loci'"
    class="absolute bottom-0 left-0 ibm-plex-mono"
  >
    <div
      v-if="highlightLabelChanged.kind === 'element-loci'"
      class="bg-black/75 px-3 py-1.5 flex flex-row gap-2 items-end justify-between"
    >
      <div class="mr-1 min-w-24">
        <span class="text-4xl text-yellow-400 mr-1">
          {{ highlightLabelChanged.atom?.typeSymbol ?? ' ' }}
        </span>
        <span class="text-base text-yellow-400">
          {{ highlightLabelChanged.atom?.authAtomId ?? ' ' }}
        </span>
      </div>

      <div class="flex flex-row items-end gap-2">
        <div class="flex flex-col items-center min-w-10">
          <div class="text-yellow-400">
            {{ highlightLabelChanged.atom?.id ?? '' }}
          </div>
          <div class="text-[10px] text-gray-300">ATOM</div>
        </div>

        <div class="flex flex-col items-center min-w-16">
          <div class="text-yellow-400">
            {{ highlightLabelChanged.residue.labelCompId }}
            {{ highlightLabelChanged.residue.authSeqId }}
          </div>
          <div class="text-[10px] text-gray-300">RESIDUE</div>
        </div>

        <div class="flex flex-col items-center">
          <div class="text-yellow-400">{{ highlightLabelChanged.chain }}</div>
          <div class="text-[10px] text-gray-300">CHAIN</div>
        </div>

        <div class="flex flex-col items-center">
          <div class="text-yellow-400 max-w-24 truncate">
            {{ highlightLabelChanged.entryName }}
          </div>
          <div class="text-[10px] text-gray-300">ENTRY</div>
        </div>

        <div class="flex flex-col items-center min-w-14">
          <div class="text-yellow-400">
            {{ highlightLabelChanged.atom?.x.toFixed(3) ?? ' ' }}
          </div>
          <div class="text-[10px] text-gray-300">X</div>
        </div>

        <div class="flex flex-col items-center min-w-14">
          <div class="text-yellow-400">
            {{ highlightLabelChanged.atom?.y.toFixed(3) ?? ' ' }}
          </div>
          <div class="text-[10px] text-gray-300">Y</div>
        </div>

        <div class="flex flex-col items-center min-w-14">
          <div class="text-yellow-400">
            {{ highlightLabelChanged.atom?.z.toFixed(3) ?? ' ' }}
          </div>
          <div class="text-[10px] text-gray-300">Z</div>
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
        class="bg-black/75 px-3 py-1.5 flex flex-row gap-2 items-end justify-between"
      >
        <div class="mr-1 min-w-24">
          <span class="text-4xl text-yellow-400 mr-1">{{
            e.atom.typeSymbol
          }}</span>
          <span class="text-base text-yellow-400">{{ e.atom.authAtomId }}</span>
        </div>

        <div class="flex flex-row items-end gap-2">
          <div class="flex flex-col items-center min-w-10">
            <div class="text-yellow-400">{{ e.atom.id }}</div>
            <div class="text-[10px] text-gray-300">ATOM</div>
          </div>

          <div class="flex flex-col items-center min-w-16">
            <div class="text-yellow-400">
              {{ e.residue.labelCompId }} {{ e.residue.authSeqId }}
            </div>
            <div class="text-[10px] text-gray-300">RESIDUE</div>
          </div>

          <div class="flex flex-col items-center">
            <div class="text-yellow-400">{{ e.chain }}</div>
            <div class="text-[10px] text-gray-300">CHAIN</div>
          </div>

          <div class="flex flex-col items-center">
            <div class="text-yellow-400 max-w-24 truncate">
              {{ e.entryName }}
            </div>
            <div class="text-[10px] text-gray-300">ENTRY</div>
          </div>

          <div class="flex flex-col items-center min-w-14">
            <div class="text-yellow-400">{{ e.atom.x.toFixed(3) }}</div>
            <div class="text-[10px] text-gray-300">X</div>
          </div>

          <div class="flex flex-col items-center min-w-14">
            <div class="text-yellow-400">{{ e.atom.y.toFixed(3) }}</div>
            <div class="text-[10px] text-gray-300">Y</div>
          </div>

          <div class="flex flex-col items-center min-w-14">
            <div class="text-yellow-400">{{ e.atom.z.toFixed(3) }}</div>
            <div class="text-[10px] text-gray-300">Z</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
