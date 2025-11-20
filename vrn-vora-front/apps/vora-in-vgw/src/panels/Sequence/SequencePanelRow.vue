<script setup lang="ts">
import { computed } from 'vue'
import { getProteinOneLetterCode } from 'molstar/lib/mol-model/sequence/constants'
import {
  // getResiduesInludeMissing2,
  type VoraMolstar,
  type VoraProteinChain,
  type VoraResidue,
} from '@vrn-vora-front/components-molstar'

export interface MissingResidueInfo {
  label_seq_id: number
  label_comp_id: string
}

const props = defineProps<{
  vm: VoraMolstar
  protein: VoraProteinChain
}>()

const entryLabel = computed(() => props.protein.model.entry.label)
const multiModels = computed(() => props.protein.model.entry.models.length > 1)
const modelIndex = computed(() => props.protein.model.modelIndex)
const modelIndexForHuman = computed(
  () => props.protein.model.model.data!.modelNum,
)
const chainId = computed(() => props.protein.chain)

function* getResidues() {
  if (props.protein.residues.length === 0) return

  const component = props.protein.model.protein.component.data!
  const model = props.protein.model.model.data!

  // const b2 = getResiduesInludeMissing2(props.protein.component, 'A')

  console.log('SEQ', props.protein.chain, props.protein.sequence)

  // console.log('Missing residues', b2)

  const residues = props.protein.residues.values()

  let index = props.protein.residues[0]!.residue.authSeqId
  do {
    const r = residues.next()
    if (r.done) return

    const residue = r.value
    while (residue.residue.authSeqId > index) {
      yield {
        residue: {
          labelCompId: 'EMPTY',
          authSeqId: index,
        } as const,
      }
      index++
    }

    yield residue
    index++
  } while (true)
}

function handleClickSymbol(residue: VoraResidue) {
  // TODO
  console.log('Clicked symbol')
}
</script>

<template>
  <!-- Header Column -->
  <div class="h-[2em] sticky left-0 z-1 flex flex-row pl-1 bg-[#283136]">
    <span
      class="self-end font-semibold leading-none"
      :title="
        multiModels
          ? `${entryLabel}\nModel Index: ${modelIndexForHuman}\nChain: ${chainId}`
          : `${entryLabel}\nChain: ${chainId}`
      "
    >
      <span class="inline-block">{{ entryLabel }}</span>

      <span
        v-if="props.protein.model.entry.models.length > 1"
        class="inline-block ml-1"
        >{{ modelIndexForHuman }}</span
      >
      <span class="inline-block ml-1">{{ chainId }}</span>
    </span>
  </div>

  <!-- Sequence Column -->
  <div class="h-[2em] flex flex-row flex-nowrap items-end">
    <template
      v-for="(r, index) in getResidues()"
      :key="r.residue.authSeqId"
    >
      <ruby
        v-if="r.residue.labelCompId === 'EMPTY'"
        :title="r.residue.authSeqId.toString()"
      >
        _<rt
          v-if="index % 10 === 0"
          class="absolute left-0 bottom-full text-[1em] leading-none font-medium border-l-2 pl-px"
          >{{ r.residue.authSeqId }}</rt
        >
      </ruby>

      <ruby
        v-else
        :data-code="getProteinOneLetterCode(r.residue.labelCompId)"
        :title="`${(r as VoraResidue).residue.chain}: ${r.residue.labelCompId} ${r.residue.authSeqId}`"
        @mouseenter="
          vm.managers.interaction.highlightOnly((r as VoraResidue).component)
        "
        @mouseleave="vm.managers.interaction.clearHighlights()"
        @click="handleClickSymbol(r as VoraResidue)"
        ><rt
          v-if="index % 10 === 0"
          class="absolute left-0 bottom-full text-[1em] leading-none font-medium border-l-2 pl-px"
          >{{ r.residue.authSeqId }}</rt
        ></ruby
      >
    </template>
    <!-- <ruby
      v-for="(r, index) in props.protein.residues"
      :key="r.residue.authSeqId"
      :data-code="getProteinOneLetterCode(r.residue.labelCompId)"
      :title="`${r.residue.chain}: ${r.residue.labelCompId} ${r.residue.authSeqId}`"
      @mouseenter="vm.managers.interaction.highlightOnly(r.component)"
      @mouseleave="vm.managers.interaction.clearHighlights()"
      @click="handleClickSymbol(r)"
      ><rt
        v-if="index % 10 === 0"
        class="absolute left-0 bottom-full text-[1em] leading-none font-medium border-l-2 pl-px"
        >{{ r.residue.authSeqId }}</rt
      ></ruby
    > -->
  </div>
</template>

<style scoped>
ruby {
  position: relative;
  line-height: 1;
  font-weight: 600;
  padding-inline: 2px;
  cursor: pointer;

  color: white;
  & rt {
    color: white;
  }

  &::after {
    content: attr(data-code);
  }

  background-color: black;
}

/* Plan A: Maestro Color Palette */
ruby[data-code='D' i],
ruby[data-code='E' i] {
  background-color: lch(from red 65 C H);

  &:hover {
    background-color: lch(from red 35 C H);
  }
}
ruby[data-code='H' i],
ruby[data-code='K' i],
ruby[data-code='R' i] {
  background-color: lch(from blue 65 C H);

  &:hover {
    background-color: lch(from blue 35 C H);
  }
}
ruby[data-code='A' i],
ruby[data-code='G' i],
ruby[data-code='I' i],
ruby[data-code='L' i],
ruby[data-code='M' i],
ruby[data-code='V' i] {
  background-color: lch(from green 65 C H);

  &:hover {
    background-color: lch(from green 35 C H);
  }
}

ruby[data-code='F' i],
ruby[data-code='W' i],
ruby[data-code='Y' i] {
  background-color: lch(from orange 65 C H);

  &:hover {
    background-color: lch(from orange 35 C H);
  }
}
ruby[data-code='N' i],
ruby[data-code='S' i],
ruby[data-code='T' i],
ruby[data-code='Q' i] {
  background-color: lch(from cyan 65 C H);

  &:hover {
    background-color: lch(from cyan 35 C H);
  }
}
ruby[data-code='C' i] {
  background-color: lch(from yellow 65 C H);

  &:hover {
    background-color: lch(from yellow 35 C H);
  }
}
ruby[data-code='P' i] {
  background-color: lch(from darkgray 65 C H);

  &:hover {
    background-color: lch(from darkgray 35 C H);
  }
}

/* Plan B: Mol* Color Palette */
/* src/mol-theme/color/residue-name.ts */
/* protein colors from Jmol http://jmol.sourceforge.net/jscolors/ */
</style>
