<script setup lang="ts">
import { computed } from 'vue'
import type {
  VoraMolstar,
  VoraNucleicChain,
  VoraProteinChain,
} from '@vrn-vora-front/components-molstar'
import { vClickOrDblclick } from '../../utils/directives/clickOrDblclick'

type SequenceChain = VoraProteinChain | VoraNucleicChain

type SequencePresentPart = {
  missing: false
  code: string
  labelAsymId: string
  labelCompId: string
  labelSeqId: number
  authSeqId: number
  residue: {
    toLoci: (...args: any[]) => any
    selection: {
      state: 'none' | 'partial' | 'all'
    }
  }
}

type SequenceMissingPart = {
  missing: true
  code: string
  title: string
}

type SequencePart = SequencePresentPart | SequenceMissingPart

const props = defineProps<{
  vm: VoraMolstar
  row: {
    chain: SequenceChain
    parts: SequencePart[]
  }
}>()

const emit = defineEmits<{
  selectionctrlclick: [index: number]
  selectionshiftclick: [index: number]
  selectiondblclick: [event: PointerEvent, index: number]
  selectionclick: [index: number]
}>()

const entryLabel = computed(() => props.row.chain.model.entry.label)

const multiModels = computed(
  () => props.row.chain.model.entry.models.length > 1,
)
const modelNum = computed(() => props.row.chain.model.model.data!.modelNum)
const chainId = computed(() => props.row.chain.chain)

const parts = computed(() => props.row.parts)

function handleResidueMouseEnter(part: SequencePart) {
  if (part.missing) return

  const loci = part.residue.toLoci()
  if (loci == null) return
  props.vm.managers.interaction.highlightOnly(loci)
}

function handleChainMouseEnter() {
  const loci = props.row.chain.toLoci()
  if (loci == null) return
  props.vm.managers.interaction.highlightOnly(loci)
}

function handleChainSelectToggle() {
  const loci = props.row.chain.toLoci()
  if (loci == null) return
  props.vm.managers.interaction.selectToggle(loci)
}

function handleChainSelectOnly() {
  const loci = props.row.chain.toLoci()
  if (loci == null) return
  props.vm.managers.interaction.selectOnly(loci)
}
</script>

<template>
  <div class="h-[2em] sticky left-0 z-1 flex flex-row px-1 bg-[#283136]">
    <span
      class="self-end font-semibold leading-none w-full flex flex-row items-center justify-between"
      :title="
        multiModels
          ? `${entryLabel}\nModel Num: ${modelNum}\nChain: ${chainId}`
          : `${entryLabel}\nChain: ${chainId}`
      "
      @mouseenter="handleChainMouseEnter"
      @mouseleave="vm.managers.interaction.clearHighlights()"
      @click.ctrl.exact="handleChainSelectToggle"
      @click.exact="handleChainSelectOnly"
    >
      <span class="inline-block truncate max-w-[60px]"
        >{{ entryLabel
        }}<span
          v-if="props.row.chain.model.entry.models.length > 1"
          class="inline-block ml-1"
          >{{ modelNum }}</span
        ></span
      >

      <span class="inline-block ml-1">{{ chainId }}</span>
    </span>
  </div>

  <div class="h-[2em] flex flex-row flex-nowrap items-end">
    <template
      v-for="(part, index) in parts"
      :key="
        part.missing
          ? `missing-${index}-${part.code}`
          : `${part.labelAsymId}:${part.labelSeqId}:${part.authSeqId}`
      "
    >
      <ruby
        v-if="part.missing"
        :title="part.title"
        :data-code="part.code"
        class="missing"
      ></ruby>

      <ruby
        v-else
        v-click-or-dblclick="{
          click: (event) => {
            switch (true) {
              case event.ctrlKey && event.shiftKey:
                return
              case event.ctrlKey:
                return emit('selectionctrlclick', index)
              case event.shiftKey:
                return emit('selectionshiftclick', index)
              default:
                return emit('selectionclick', index)
            }
          },
          dblclick: (event) => emit('selectiondblclick', event, index),
        }"
        :class="{
          selected: part.residue.selection.state !== 'none',
        }"
        :data-code="part.code"
        :title="`${props.row.chain.chain}: ${part.labelCompId} ${part.authSeqId}`"
        @mouseenter="handleResidueMouseEnter(part)"
        @mouseleave="vm.managers.interaction.clearHighlights()"
        ><rt
          v-if="index % 10 === 0"
          class="auth-seq-id"
          >{{ part.authSeqId }}</rt
        ></ruby
      >
    </template>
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

ruby.missing {
  color: gray;
  & rt {
    color: gray;
  }

  cursor: not-allowed;
}

ruby rt.auth-seq-id {
  position: absolute;
  left: 0;
  bottom: 100%;
  font-size: 1em;
  line-height: 1;
  font-weight: 500;
  border-left-style: solid;
  border-left-width: 2px;
  padding-left: 1px;
}

ruby[data-code='D' i],
ruby[data-code='E' i] {
  --seq-color-base: red;
}

ruby[data-code='H' i],
ruby[data-code='K' i],
ruby[data-code='R' i] {
  --seq-color-base: blue;
}

ruby[data-code='A' i],
ruby[data-code='G' i],
ruby[data-code='I' i],
ruby[data-code='L' i],
ruby[data-code='M' i],
ruby[data-code='V' i] {
  --seq-color-base: green;
}

ruby[data-code='F' i],
ruby[data-code='W' i],
ruby[data-code='Y' i] {
  --seq-color-base: orange;
}

ruby[data-code='N' i],
ruby[data-code='S' i],
ruby[data-code='T' i],
ruby[data-code='Q' i] {
  --seq-color-base: cyan;
}

ruby[data-code='C' i] {
  --seq-color-base: yellow;
}

ruby[data-code='P' i] {
  --seq-color-base: darkgray;
}

ruby[data-code] {
  &:not(.selected) {
    background-color: hsl(
      from var(--seq-color-base, black) h calc(s * 0.75) calc(l * 0.9)
    );

    &:hover {
      background-color: hsl(
        from var(--seq-color-base, black) h calc(s * 0.75) calc(l * 0.5)
      );
    }

    &.missing {
      background-color: hsl(
        from var(--seq-color-base, black) h calc(s * 0.75) calc(l * 0.3)
      );

      &:hover {
        background-color: hsl(
          from var(--seq-color-base, black) h calc(s * 0.75) calc(l * 0.1)
        );
      }
    }
  }

  &.selected {
    color: hsl(from var(--seq-color-base, black) h calc(s * 3) l);
    background-color: color-mix(in srgb, blue 70%, black 30%);

    &:hover {
      color: white;
      background-color: black;
    }
  }
}
</style>
