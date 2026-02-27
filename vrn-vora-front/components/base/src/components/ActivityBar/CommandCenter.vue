<script setup lang="ts">
import { useEventListener } from '@vueuse/core'
import { vOnClickOutside } from '@vueuse/components'
import {
  computed,
  nextTick,
  onMounted,
  ref,
  useTemplateRef,
  watch,
  watchEffect,
} from 'vue'
import type { ICommander, ICommanderOption } from './Commander'

const props = defineProps<{
  commander?: ICommander
}>()

const emit = defineEmits<{
  close: []
}>()

const dialogRef = useTemplateRef('container')
useEventListener(window, 'keydown', (event) => {
  switch (true) {
    case event.code === 'Escape':
      emit('close')
      break

    default:
      break
  }
})

const inputRef = useTemplateRef('input')
onMounted(() => inputRef.value?.focus())
const inputValue = ref('')
const inputModelValue = computed({
  get: () => inputValue.value,
  set: (value: string) => {
    inputValue.value = props.commander?.normalizeInput?.(value) ?? value
  },
})

const options = ref<ICommanderOption[]>([])
watchEffect(() => {
  options.value = props.commander?.onInput(inputValue.value) ?? []
})

const focusedOptionIndex = ref(NaN)
watch([inputValue, options], () => {
  // if inputvalue is changed, reset focusedOptionIndex to 0 or NaN
  const activeOption = options.value.filter((option) => !option.disabled).at(0)
  focusedOptionIndex.value = activeOption
    ? options.value.indexOf(activeOption)
    : NaN
})
watch(focusedOptionIndex, (newIndex) => {
  // if focusedOptionIndex is NaN, focus the input
  nextTick().then(() => {
    inputRef.value?.focus()

    if (!isNaN(newIndex)) {
      dialogRef.value
        ?.querySelector(`button[data-focused="true"]`)
        ?.scrollIntoView({
          behavior: 'instant',
          block: 'center',
          inline: 'nearest',
        })
    }
  })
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
    v-on-click-outside="() => $emit('close')"
    class="absolute -top-[2px] -left-[30px] right-0 h-max bg-[#433a79] rounded-md border-[#705fd5] shadow-xl border-[1px] p-2 hover:text-current"
    style="width: calc(100% + 60px)"
  >
    <input
      ref="input"
      v-model="inputModelValue"
      :placeholder="props.commander?.description ?? 'Search in workspace'"
      type="text"
      class="w-full pl-2 bg-white rounded-[3px] text-black placeholder:text-gray-400"
      @keydown.up.prevent="moveFocus('up')"
      @keydown.down.prevent="moveFocus('down')"
      @keydown.enter.prevent="
        props.commander?.onSelect(options[focusedOptionIndex]!)
      "
    />

    <ul
      v-if="props.commander"
      class="flex flex-col pt-2 gap-1 text-white/50 max-h-[50vh] overflow-y-auto"
      style="scrollbar-color: rgba(255, 255, 255, 0.3) transparent"
    >
      <li
        v-for="(option, index) of options"
        :key="index"
      >
        <button
          type="button"
          class="w-full px-3 rounded-sm flex flex-row justify-between disabled:text-white/25 disabled:italic hover:not-disabled:text-white/75 hover:not-disabled:bg-white/10 hover:not-disabled:cursor-pointer data-[focused=true]:bg-white/20! data-[focused=true]:text-white!"
          :disabled="option.disabled"
          :data-focused="focusedOptionIndex === index"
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
