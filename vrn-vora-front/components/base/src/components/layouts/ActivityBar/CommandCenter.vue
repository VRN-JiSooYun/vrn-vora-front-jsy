<script setup lang="ts">
import { onClickOutside, useEventListener, watchDebounced } from '@vueuse/core'
import { onMounted, ref, useTemplateRef, watch, watchEffect } from 'vue'
import type { ICommander, ICommanderOption } from './Commander'

const props = defineProps<{
  commander?: ICommander
}>()

const emit = defineEmits<{
  close: []
}>()

const dialogRef = useTemplateRef('container')
onClickOutside(dialogRef, () => emit('close'))
useEventListener(
  window,
  'keydown',
  (event) => {
    switch (true) {
      case event.code === 'Escape':
        emit('close')
        break
      case event.ctrlKey &&
        event.code === 'SOMETHING MUST BE PREVENTED BEFORE GLOBAL SHORTCUTS':
        // TODO
        event.stopPropagation()
        break

      default:
        break
    }
  },
  { capture: true },
)

const inputRef = useTemplateRef('input')
onMounted(() => inputRef.value?.focus())
const inputValue = ref('')

const options = ref<ICommanderOption[]>([])
watchDebounced(
  inputValue,
  async () => {
    options.value = (await props.commander?.onInput(inputValue.value)) ?? []
  },
  { debounce: 150, maxWait: 300 },
)

const focusedOptionIndex = ref(NaN)
watchEffect(() => {
  // if inputvalue is changed, reset focusedOptionIndex to 0 or NaN
  // TODO
})

function moveFocus(direction: 'up' | 'down') {
  if (options.value.filter((o) => !o.disabled).length === 0) return

  if (isNaN(focusedOptionIndex.value)) {
    focusedOptionIndex.value = direction === 'up' ? options.value.length - 1 : 0
  } else {
    const newIndex = focusedOptionIndex.value + (direction === 'up' ? -1 : 1)
    focusedOptionIndex.value =
      (newIndex + options.value.length) % options.value.length
  }

  const nextOption = options.value.at(focusedOptionIndex.value)

  // If the next option is disabled, skip it
  if (nextOption && nextOption.disabled) moveFocus(direction)
}

//#region reset on start and when commander changes
async function resetInputNOptions() {
  inputValue.value = props.commander?.defaultValue ?? ''
  options.value = (await props.commander?.onInput(inputValue.value)) ?? []

  const activeOption = options.value.filter((option) => !option.disabled).at(0)
  focusedOptionIndex.value = activeOption
    ? options.value.indexOf(activeOption)
    : NaN

  inputRef.value?.focus()
}
resetInputNOptions()
watch(() => props.commander, resetInputNOptions)
//#endregion
</script>

<template>
  <div
    ref="container"
    class="absolute -top-[2px] -left-[30px] right-0 h-max bg-[#433a79] rounded-md border-[#705fd5] shadow-xl border-[1px] p-2 hover:text-current"
    style="width: calc(100% + 60px)"
  >
    <input
      ref="input"
      v-model="inputValue"
      :placeholder="props.commander?.description ?? 'Search in workspace'"
      type="text"
      class="w-full pl-2 bg-[#7f6fd3] rounded-[3px] text-white"
      @keydown.up.prevent="moveFocus('up')"
      @keydown.down.prevent="moveFocus('down')"
      @keydown.enter.prevent="
        props.commander?.onSelect(options[focusedOptionIndex])
      "
    />

    <ul
      v-if="props.commander"
      class="flex flex-col pt-2 gap-1 text-white/40"
      @wheel.prevent="
        (event) => {
          if (event.deltaY < 0) {
            moveFocus('up')
          } else if (event.deltaY > 0) {
            moveFocus('down')
          }
        }
      "
    >
      <li
        v-for="(option, index) of options"
        :key="index"
      >
        <button
          type="button"
          class="w-full px-3 rounded-sm flex flex-row justify-between disabled:text-white/15 disabled:italic hover:not-disabled:text-white/60 hover:not-disabled:bg-white/20 hover:not-disabled:cursor-pointer"
          :class="{
            'bg-white/20 text-white!': focusedOptionIndex === index,
          }"
          :disabled="option.disabled"
          @click="props.commander.onSelect(option)"
        >
          <span>
            {{ option.title }}
          </span>

          <span>
            {{ option.description }}
          </span>
        </button>
      </li>
    </ul>
  </div>
</template>
