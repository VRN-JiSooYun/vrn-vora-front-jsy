<script setup lang="ts">
import { computed } from 'vue'
import type {
  VoraMolstar,
  VoraProteinChain,
} from '@vrn-vora-front/components-molstar'
import { vClickOrDblclick } from '../../utils/directives/clickOrDblclick'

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

const entryLabel = computed(() => props.protein.model.entry.label)
const multiModels = computed(() => props.protein.model.entry.models.length > 1)
const modelNum = computed(() => props.protein.model.model.data!.modelNum)
const chainId = computed(() => props.protein.chain)
</script>

<template>
  <!-- Header Column -->
  <div class="h-[2em] sticky left-0 z-1 flex flex-row pl-1 bg-[#283136]">
    <span
      class="self-end font-semibold leading-none"
      :title="
        multiModels
          ? `${entryLabel}\nModel Num: ${modelNum}\nChain: ${chainId}`
          : `${entryLabel}\nChain: ${chainId}`
      "
      @mouseenter="vm.managers.interaction.highlightOnly(protein.component)"
      @mouseleave="vm.managers.interaction.clearHighlights()"
      @click.ctrl.exact="
        vm.managers.interaction.selectToggle(protein.component)
      "
      @click.exact="vm.managers.interaction.selectOnly(protein.component)"
    >
      <span class="inline-block">{{ entryLabel }}</span>

      <span
        v-if="props.protein.model.entry.models.length > 1"
        class="inline-block ml-1"
        >{{ modelNum }}</span
      >
      <span class="inline-block ml-1">{{ chainId }}</span>
    </span>
  </div>

  <!-- Sequence Column -->
  <div class="h-[2em] flex flex-row flex-nowrap items-end">
    <template
      v-for="(part, index) in props.protein.sequence"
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
        :data-code="part.code"
        :title="`${props.protein.chain}: ${part.labelCompId} ${part.authSeqId}`"
        @mouseenter="
          vm.managers.interaction.highlightOnly(part.residue.component)
        "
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

/* Plan A: Maestro Color Palette */
ruby[data-code='D' i],
ruby[data-code='E' i] {
  background-color: lch(from red 65 C H);

  &:hover {
    background-color: lch(from red 35 C H);
  }

  &.missing {
    background-color: lch(from red 20 C H);

    &:hover {
      background-color: lch(from red 10 C H);
    }
  }
}
ruby[data-code='H' i],
ruby[data-code='K' i],
ruby[data-code='R' i] {
  background-color: lch(from blue 65 C H);

  &:hover {
    background-color: lch(from blue 35 C H);
  }

  &.missing {
    background-color: lch(from blue 20 C H);

    &:hover {
      background-color: lch(from blue 10 C H);
    }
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

  &.missing {
    background-color: lch(from green 20 C H);

    &:hover {
      background-color: lch(from green 10 C H);
    }
  }
}

ruby[data-code='F' i],
ruby[data-code='W' i],
ruby[data-code='Y' i] {
  background-color: lch(from orange 65 C H);

  &:hover {
    background-color: lch(from orange 35 C H);
  }

  &.missing {
    background-color: lch(from orange 20 C H);

    &:hover {
      background-color: lch(from orange 10 C H);
    }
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

  &.missing {
    background-color: lch(from cyan 20 C H);

    &:hover {
      background-color: lch(from cyan 10 C H);
    }
  }
}
ruby[data-code='C' i] {
  background-color: lch(from yellow 65 C H);

  &:hover {
    background-color: lch(from yellow 35 C H);
  }

  &.missing {
    background-color: lch(from yellow 20 C H);

    &:hover {
      background-color: lch(from yellow 10 C H);
    }
  }
}
ruby[data-code='P' i] {
  background-color: lch(from darkgray 65 C H);

  &:hover {
    background-color: lch(from darkgray 35 C H);
  }

  &.missing {
    background-color: lch(from darkgray 20 C H);

    &:hover {
      background-color: lch(from darkgray 10 C H);
    }
  }
}

/* Plan B: Mol* Color Palette */
/* src/mol-theme/color/residue-name.ts */
/* protein colors from Jmol http://jmol.sourceforge.net/jscolors/ */
</style>
