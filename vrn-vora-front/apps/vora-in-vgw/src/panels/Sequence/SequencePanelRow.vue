<script setup lang="ts">
import { computed } from 'vue'
import type {
  VoraMolstar,
  VoraProteinChain,
} from '@vrn-vora-front/components-molstar'
import { vClickOrDblclick } from '../../utils/directives/clickOrDblclick'
import { computedObservable } from '../../utils/composable/rxjs'

const props = defineProps<{
  vm: VoraMolstar
  protein: VoraProteinChain
}>()

const emit = defineEmits<{
  selectionctrlclick: [index: number]
  selectionshiftclick: [index: number]
  selectiondblclick: [event: PointerEvent, index: number]
  selectionclick: [index: number]
}>()

const entryLabel = computedObservable(
  props.vm.managers.structure.changed,
  () => props.protein.model.entry.label,
)

// edit here when editing feature is implemented
const multiModels = computed(() => props.protein.model.entry.models.length > 1)
const modelNum = computed(() => props.protein.model.model.data!.modelNum)
const chainId = computed(() => props.protein.chain)

const parts = computedObservable(props.vm.managers.structure.changed, () => {
  return props.protein.sequence
    .filter((part) =>
      part.missing
        ? true
        : !props.protein.model.isResidueDeleted(part.residue.residue),
    )
    .map((part) => ({
      ...part,
      selected: part.missing ? false : part.residue.selection.state !== 'none',
    }))
})

function handleResidueMouseEnter(part: (typeof parts.value)[number]) {
  if (part.missing) return

  const loci = part.residue.toLoci()
  if (loci == null) return
  props.vm.managers.interaction.highlightOnly(loci)
}

function handleProteinMouseEnter() {
  const loci = props.protein.toLoci()
  if (loci == null) return
  props.vm.managers.interaction.highlightOnly(loci)
}

function handleProteinSelectToggle() {
  const loci = props.protein.toLoci()
  if (loci == null) return
  props.vm.managers.interaction.selectToggle(loci)
}

function handleProteinSelectOnly() {
  const loci = props.protein.toLoci()
  if (loci == null) return
  props.vm.managers.interaction.selectOnly(loci)
}
</script>

<template>
  <!-- Header Column -->
  <div class="h-[2em] sticky left-0 z-1 flex flex-row px-1 bg-[#283136]">
    <span
      class="self-end font-semibold leading-none w-full flex flex-row items-center justify-between"
      :title="
        multiModels
          ? `${entryLabel}\nModel Num: ${modelNum}\nChain: ${chainId}`
          : `${entryLabel}\nChain: ${chainId}`
      "
      @mouseenter="handleProteinMouseEnter"
      @mouseleave="vm.managers.interaction.clearHighlights()"
      @click.ctrl.exact="handleProteinSelectToggle"
      @click.exact="handleProteinSelectOnly"
    >
      <span class="inline-block truncate max-w-[60px]"
        >{{ entryLabel
        }}<span
          v-if="props.protein.model.entry.models.length > 1"
          class="inline-block ml-1"
          >{{ modelNum }}</span
        ></span
      >

      <span class="inline-block ml-1">{{ chainId }}</span>
    </span>
  </div>

  <!-- Sequence Column -->
  <div class="h-[2em] flex flex-row flex-nowrap items-end">
    <template
      v-for="(part, index) in parts"
      :key="part.missing ? `${part.code}|${index}` : part.labelSeqId"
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
        :title="`${props.protein.chain}: ${part.labelCompId} ${part.authSeqId}`"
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
/*
ruby.selected[data-code='D' i] {
  background-color: black;
} */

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
  /* acidic, hydrophilic */
  --seq-color-base: red;
}

ruby[data-code='H' i],
ruby[data-code='K' i],
ruby[data-code='R' i] {
  /* basic, hydrophilic */
  --seq-color-base: blue;
}

ruby[data-code='A' i],
ruby[data-code='G' i],
ruby[data-code='I' i],
ruby[data-code='L' i],
ruby[data-code='M' i],
ruby[data-code='V' i] {
  /* neutral, hydrophobic, aliphatic */
  --seq-color-base: green;
}

ruby[data-code='F' i],
ruby[data-code='W' i],
ruby[data-code='Y' i] {
  /* neutral, hydrophobic, aromatic */
  --seq-color-base: orange;
}

ruby[data-code='N' i],
ruby[data-code='S' i],
ruby[data-code='T' i],
ruby[data-code='Q' i] {
  /* neutral, hydrophilic */
  --seq-color-base: cyan;
}

ruby[data-code='C' i] {
  /* primary thiol */
  --seq-color-base: yellow;
}

ruby[data-code='P' i] {
  /* imino acid */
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

/* Plan B: Mol* Color Palette */
/* src/mol-theme/color/residue-name.ts */
/* protein colors from Jmol http://jmol.sourceforge.net/jscolors/ */
</style>
