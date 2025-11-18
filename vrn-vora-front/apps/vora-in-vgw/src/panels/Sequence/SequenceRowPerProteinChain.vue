<script setup lang="ts">
import { useEventListener, whenever } from '@vueuse/core'
import { ref, useTemplateRef } from 'vue'

const seq = `6lubasoeifjsaoiejfosiaejfoisaejfsoiejasoiefjaosiefjoiasejfoseiaaseofijaseoifjasoeifsaoefjiosefjoaisejfssaefiojjfsaoiefjosaiejfjsfaeoifjsaefoijasoiefjasoisaioefjoasiejfoiseajfefjaosiefjoiasejfoseiaaseofijaseoifjasoeifsaoefjiosefjoaisejf ssaefiojjfsaoiefjosaiejfjsfaeoifjsaefoijasoiefjasoisaioefjoasiejfoiseajfefjaosiefjoiasejfoseiaaseofijaseoifjasoeifsaoefjiosefjoaisejf ssaefiojjfsaoiefjosaiejfjsfaeoifjsaefoijasoiefjasoisaioefjoasiejfoiseajfefjaosiefjoiasejfoseiaaseofijaseoifjasoeifsaoefjiosefjoaisejf ssaefiojjfsaoiefjosaiejfjsfaeoifjsaefoijasoiefjasoisaioefjoasiejfoiseajfefjaosiefjoiasejfoseiaaseofijaseoifjasoeifsaoefjiosefjoaisejf ssaefiojjfsaoiefjosaiejfjsfaeoifjsaefoijasoiefjasoisaioefjoasiejfoiseajfefjaosiefjoiasejfoseiaaseofijaseoifjasoeifsaoefjiosefjoaisejf ssaefiojjfsaoiefjosaiejfjsfaeoifjsaefoijasoiefjasoisaioefjoasiejfoiseajf`

// const abc = ref(0)
function handleWheel(event: WheelEvent) {
  // if (event.shiftKey === false) return
  // event.preventDefault()
  // console.log(event.target as HTMLDivElement)
  // const container = templateRef.value
  // if (!container) return
  // // horizontal scroll
  // container.scrollLeft += event.deltaY
}
</script>

<template>
  <div
    class="flex flex-row relative"
    @wheel="handleWheel"
  >
    <!-- protein x chain -->
    <div
      class="shrink-0 w-[70px] h-[2em] flex bg-black z-1 absolute top-0 left-0"
    >
      <span class="self-end font-semibold">
        <span>6DUK</span>
        <span class="ml-1">A</span>
      </span>
    </div>

    <!-- sequence -->
    <div
      class="flex-1 whitespace-pre ml-[70px] overflow-x-auto overflow-y-clip sequence"
    >
      <div class="h-[1em]"></div>
      <!-- inline-block for fitting height for 1em -->
      <div class="font-semibold uppercase *:inline-block">
        <ruby
          v-for="(symbol, index) in seq"
          :key="index"
          class="relative bg-amber-700"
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
            class="absolute left-0 bottom-full text-[1em] leading-[1em] font-medium"
            >{{ index + 697 }}</rt
          ></ruby
        >
      </div>
    </div>
  </div>
</template>

<style scoped>
/* hide horizontal scrollbar for firefox */
.sequence {
  scrollbar-width: none;
}

/* hide horizontal scrollbar for webkit-based */
.sequence::-webkit-scrollbar {
  display: none;
}
</style>
