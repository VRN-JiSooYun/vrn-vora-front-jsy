<script setup lang="ts">
import type { VoraProteinChain } from '@vrn-vora-front/components-molstar'

const props = defineProps<{
  protein: VoraProteinChain
}>()

const seq = `6lubasoeifjsaoiejfosiaejfoisaejfsoiejasoiefjaosiefjoiasejfoseiaaseofijaseoifjasoeifsaoefjiosefjoaisejfssaefiojjfsaoiefjosaiejfjsfaeoifjsaefoijasoiefjasoisaioefjoasiejfoiseajfefjaosiefjoiasejfoseiaaseofijaseoifjasoeifsaoefjiosefjoaisejf ssaefiojjfsaoiefjosaiejfjsfaeoifjsaefoijasoiefjasoisaioefjoasiejfoiseajfefjaosiefjoiasejfoseiaaseofijaseoifjasoeifsaoefjiosefjoaisejf ssaefiojjfsaoiefjosaiejfjsfaeoifjsaefoijasoiefjasoisaioefjoasiejfoiseajfefjaosiefjoiasejfoseiaaseofijaseoifjasoeifsaoefjiosefjoaisejf ssaefiojjfsaoiefjosaiejfjsfaeoifjsaefoijasoiefjasoisaioefjoasiejfoiseajfefjaosiefjoiasejfoseiaaseofijaseoifjasoeifsaoefjiosefjoaisejf ssaefiojjfsaoiefjosaiejfjsfaeoifjsaefoijasoiefjasoisaioefjoasiejfoiseajfefjaosiefjoiasejfoseiaaseofijaseoifjasoeifsaoefjiosefjoaisejf ssaefiojjfsaoiefjosaiejfjsfaeoifjsaefoijasoiefjasoisaioefjoasiejfoiseajf`
</script>

<template>
  <!-- Header Column -->
  <div class="h-[2em] sticky left-0 z-1 flex flex-row pl-1 bg-amber-900">
    <span class="self-end font-semibold leading-none">
      <span class="inline-block">{{ props.protein.model.entry.label }}</span>
      <!-- TODO: when model count > 1 -->
      <span class="inline-block ml-1">{{ props.protein.chain }}</span>
    </span>
  </div>

  <!-- Sequence Column -->
  <div class="h-[2em] flex flex-row flex-nowrap items-end">
    <ruby
      v-for="(symbol, index) in seq"
      :key="index"
      class="relative bg-amber-700 leading-none"
      :class="{
        // TODO - follow maestro color palette
        'bg-amber-400': index % 5 === 0,
        'bg-blue-600': index % 5 === 1,
        'bg-red-600': index % 5 === 2,
        'bg-orange-400': index % 5 === 3,
        'bg-cyan-800': index % 5 === 4,
      }"
      >{{ symbol
      }}<rt
        v-if="index % 10 === 0"
        class="absolute left-0 bottom-full text-[1em] leading-none font-medium"
        >{{ index + 697 }}</rt
      ></ruby
    >
  </div>
</template>
