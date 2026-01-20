<script setup lang="ts">
import { useSubject, useSubscription } from '@vueuse/rxjs'
import { useVoraMolstar } from '../../voramolstar/store'
import type { Mode, ComplexInput, SeperateInput } from './FMOMakeSection.vue'
import { IconButton, IconifyIcon } from '@vrn-vora-front/components-base'
import { useNotificationStore } from '../../notification/store'
import { computedObservable } from '../../utils/composable/rxjs'

const props = defineProps<{
  mode: Mode
}>()

const complexInput = defineModel<ComplexInput>('complexInput', {
  required: true,
})

const seperateInput = defineModel<SeperateInput>('seperateInput', {
  required: true,
})
const vm$ = useVoraMolstar()
const vm = vm$.vm!

useSubscription(
  vm.managers.structure.changed.subscribe(() => {
    complexInput.value = {
      entries: complexInput.value.entries.filter((ce) =>
        vm.managers.structure.entriesIsPdbOrCif.some(
          (e) => e.data.ref === ce.data.ref,
        ),
      ),
    }

    seperateInput.value = {
      entries: seperateInput.value.entries.filter((se) =>
        vm.managers.structure.entriesIsPdbOrCif.some(
          (e) => e.data.ref === se.data.ref,
        ),
      ),
      ligands: seperateInput.value.ligands.filter((ligand) =>
        vm.managers.structure.entries
          .filter((entry) => entry.format === 'sdf')
          .flatMap((entry) => entry.models)
          .some((model) => model.model.ref === ligand.model.ref),
      ),
    }
  }),
)

const anySelection = useSubject(vm.managers.interaction.anySelection)

const cifpdbOptions = computedObservable(vm.managers.structure.changed, () =>
  vm.managers.structure.entriesIsPdbOrCif.map((entry) => ({
    id: entry.data.ref,
    label: entry.label,
  })),
)

function extractEntryFromSelection() {
  const result = vm!.managers.structure.entriesIsPdbOrCif
    .map((entry) => entry.firstModel)
    .filter((model) => model.selection.state !== 'none')

  if (result.length === 1) {
    if (props.mode === 'complex') {
      // duplicate check
      const alreadyExists = complexInput.value.entries.find(
        (entry) => entry.data.ref === result[0]!.entry.data.ref,
      )
      if (alreadyExists) return

      complexInput.value = {
        entries: [...complexInput.value.entries, result[0]!.entry],
      }
    } else if (props.mode === 'seperate') {
      // duplicate check
      const alreadyExists = seperateInput.value.entries.find(
        (entry) => entry.data.ref === result[0]!.entry.data.ref,
      )
      if (alreadyExists) return

      seperateInput.value = {
        ...seperateInput.value,
        entries: [...seperateInput.value.entries, result[0]!.entry],
      }
    }

    vm.managers.interaction.clearSelections()
  } else {
    useNotificationStore().push({
      type: 'warning',
      service: 'fmo',
      title: 'Please select exactly one .CIF or .PDB entry to extract.',
    })
  }
}

function onInputEntryBySelector(event: Event) {
  const select = event.target as HTMLSelectElement
  const optionValue = select.value

  select.value = 'placeholder'

  const selectedEntry = vm.managers.structure.entriesIsPdbOrCif.find(
    (entry) => entry.data.ref === optionValue,
  )
  if (!selectedEntry) return

  if (props.mode === 'complex') {
    // duplicate check
    const alreadyExists = complexInput.value.entries.find(
      (entry) => entry.data.ref === selectedEntry.data.ref,
    )
    if (alreadyExists) return

    complexInput.value = {
      entries: [...complexInput.value.entries, selectedEntry],
    }
  } else if (props.mode === 'seperate') {
    const alreadyExists = seperateInput.value.entries.find(
      (entry) => entry.data.ref === selectedEntry.data.ref,
    )
    if (alreadyExists) return

    seperateInput.value = {
      ...seperateInput.value,
      entries: [...seperateInput.value.entries, selectedEntry],
    }
  }
}

const sdfLigandsOptions = computedObservable(
  vm.managers.structure.changed,
  () =>
    vm.managers.structure.entries
      .filter((entry) => entry.format === 'sdf')
      .flatMap((entry) => entry.models)
      .map((model) => ({
        id: model.model.ref,
        label: model.label,
      })),
)

function extractLigandFromSelection() {
  const result = vm.managers.structure.entries
    .filter((entry) => entry.format === 'sdf')
    .flatMap((entry) => entry.models)
    .filter((model) => model.selection.state !== 'none')

  const filteredResult = result.filter(
    (model) =>
      !seperateInput.value.ligands.some(
        (ligand) => ligand.model.ref === model.model.ref,
      ),
  )

  seperateInput.value = {
    ...seperateInput.value,
    ligands: [...seperateInput.value.ligands, ...filteredResult],
  }
}

function onInputLigandBySelector(event: Event) {
  const select = event.target as HTMLSelectElement
  const optionValue = select.value

  select.value = 'placeholder'

  const selectedModel = vm.managers.structure.entries
    .filter((entry) => entry.format === 'sdf')
    .flatMap((entry) => entry.models)
    .find((model) => model.model.ref === optionValue)
  if (!selectedModel) return

  const alreadyExists = seperateInput.value.ligands.find(
    (model) => model.model.ref === selectedModel.model.ref,
  )
  if (alreadyExists) return

  seperateInput.value = {
    ...seperateInput.value,
    ligands: [...seperateInput.value.ligands, selectedModel],
  }
}
</script>

<template>
  <h2 class="font-bold text-base mt-3">Input</h2>

  <template v-if="mode === 'complex'">
    <fieldset class="border-l-2 border-black pl-2 pb-1 hover:bg-white/10">
      <div class="mb-[6px] flex flex-row justify-between items-center">
        <span class="font-bold flex flex-row items-center gap-2">
          <span class="text-sm"> CIF or PDB </span>
          <span class="font-bold text-xs px-1 rounded-xl bg-white/50">{{
            complexInput.entries.length
          }}</span>
        </span>

        <IconButton
          category="fluent"
          name="arrow-reset-24-filled"
          preset="default"
          title="Reset Protein Chain"
          @click="complexInput = { entries: [] }"
        />
      </div>

      <button
        type="button"
        class="bg-purple-800 hove r:bg-purple-900 text-white font-bold px-1 py-1 mb-1.5 cursor-pointer disabled:cursor-not-allowed disabled:bg-black/50"
        title="Extract a protein chain from selections"
        :disabled="!anySelection || complexInput.entries.length > 0"
        @click="extractEntryFromSelection"
      >
        <IconifyIcon
          collection="fluent"
          name="eyedropper-16-filled"
          class="inline"
        />
        Extract
      </button>

      <select
        class="bg-white rounded-sm w-full text-left mb-1.5 disabled:bg-gray-400 disabled:cursor-not-allowed"
        :disabled="complexInput.entries.length > 0"
        @input="onInputEntryBySelector"
      >
        <option
          value="placeholder"
          selected
          disabled
          class="bg-gray-600 text-white"
        >
          Select CIF or PDB to add
        </option>
        <option
          v-for="option of cifpdbOptions"
          :key="option.label"
          :value="option.id"
        >
          {{ option.label }}
        </option>
      </select>

      <ul v-if="complexInput.entries.length > 0">
        <li
          v-for="entry of complexInput.entries"
          :key="entry.data.ref"
          class="group/row hover:bg-white/10 flex flex-row items-center justify-between"
          @mouseenter="
            vm.managers.interaction.highlightOnly(entry.firstModel.structure)
          "
          @mouseleave="vm.managers.interaction.clearHighlights()"
          @vue:unmounted="vm.managers.interaction.clearHighlights()"
        >
          <span>
            {{ entry!.label }}
          </span>

          <IconButton
            category="codicon"
            name="trash"
            preset="default"
            class="invisible group-hover/row:visible"
            @click="
              complexInput = {
                entries: complexInput.entries.filter(
                  (e) => e.data.ref !== entry.data.ref,
                ),
              }
            "
          />
        </li>
      </ul>

      <p
        v-else
        class="text-center italic"
      >
        Nothing selected.
      </p>
    </fieldset>
  </template>

  <template v-else>
    <fieldset class="border-l-2 border-black pl-2 pb-1 hover:bg-white/10">
      <div class="mb-[6px] flex flex-row justify-between items-center">
        <span class="font-bold flex flex-row items-center gap-2">
          <span class="text-sm"> Prepared CIF or PDB </span>
          <span class="font-bold text-xs px-1 rounded-xl bg-white/50">{{
            seperateInput.entries.length
          }}</span>
        </span>

        <IconButton
          category="fluent"
          name="arrow-reset-24-filled"
          preset="default"
          title="Reset Protein Chain"
          @click="seperateInput = { ...seperateInput, entries: [] }"
        />
      </div>

      <button
        type="button"
        class="bg-purple-800 hove r:bg-purple-900 text-white font-bold px-1 py-1 mb-1.5 cursor-pointer disabled:cursor-not-allowed disabled:bg-black/50"
        title="Extract a protein chain from selections"
        :disabled="!anySelection || seperateInput.entries.length > 0"
        @click="extractEntryFromSelection"
      >
        <IconifyIcon
          collection="fluent"
          name="eyedropper-16-filled"
          class="inline"
        />
        Extract
      </button>

      <select
        class="bg-white rounded-sm w-full text-left mb-1.5 disabled:bg-gray-400 disabled:cursor-not-allowed"
        :disabled="seperateInput.entries.length > 0"
        @input="onInputEntryBySelector"
      >
        <option
          value="placeholder"
          selected
          disabled
          class="bg-gray-600 text-white"
        >
          Select prepared .CIF or .PDB to add
        </option>
        <option
          v-for="option of cifpdbOptions"
          :key="option.label"
          :value="option.id"
        >
          {{ option.label }}
        </option>
      </select>

      <ul v-if="seperateInput.entries.length > 0">
        <li
          v-for="entry of seperateInput.entries"
          :key="entry.data.ref"
          class="group/row hover:bg-white/10 flex flex-row items-center justify-between"
          @mouseenter="
            vm.managers.interaction.highlightOnly(entry.firstModel.structure)
          "
          @mouseleave="vm.managers.interaction.clearHighlights()"
          @vue:unmounted="vm.managers.interaction.clearHighlights()"
        >
          <span>
            {{ entry!.label }}
          </span>

          <IconButton
            category="codicon"
            name="trash"
            preset="default"
            class="invisible group-hover/row:visible"
            @click="
              seperateInput = {
                ...seperateInput,
                entries: seperateInput.entries.filter(
                  (e) => e.data.ref !== entry.data.ref,
                ),
              }
            "
          />
        </li>
      </ul>

      <p
        v-else
        class="text-center italic"
      >
        Nothing selected.
      </p>
    </fieldset>

    <div class="h-0 w-full border-b border-white/40"></div>

    <fieldset class="border-l-2 border-black pl-2 pb-1 hover:bg-white/10">
      <div class="mb-[6px] flex flex-row justify-between items-center">
        <span class="font-bold flex flex-row items-center gap-2">
          <span class="text-sm"> Ligand from SDF </span>
          <span class="font-bold text-xs px-1 rounded-xl bg-white/50">{{
            seperateInput.ligands.length
          }}</span>
        </span>

        <IconButton
          category="fluent"
          name="arrow-reset-24-filled"
          preset="default"
          title="Reset Protein Chain"
          @click="seperateInput = { ...seperateInput, ligands: [] }"
        />
      </div>

      <button
        type="button"
        class="bg-purple-800 hove r:bg-purple-900 text-white font-bold px-1 py-1 mb-1.5 cursor-pointer disabled:cursor-not-allowed disabled:bg-black/50"
        title="Extract a protein chain from selections"
        :disabled="!anySelection"
        @click="extractLigandFromSelection"
      >
        <IconifyIcon
          collection="fluent"
          name="eyedropper-16-filled"
          class="inline"
        />
        Extract
      </button>

      <select
        class="bg-white rounded-sm w-full text-left mb-1.5 disabled:bg-gray-400 disabled:cursor-not-allowed"
        @input="onInputLigandBySelector"
      >
        <option
          value="placeholder"
          selected
          disabled
          class="bg-gray-600 text-white"
        >
          Select SDF to add
        </option>
        <option
          v-for="option of sdfLigandsOptions"
          :key="option.label"
          :value="option.id"
        >
          {{ option.label }}
        </option>
      </select>

      <ul v-if="seperateInput.ligands.length > 0">
        <li
          v-for="model of seperateInput.ligands"
          :key="model.model.ref"
          class="group/row hover:bg-white/10 flex flex-row items-center justify-between"
          @mouseenter="vm.managers.interaction.highlightOnly(model.structure)"
          @mouseleave="vm.managers.interaction.clearHighlights()"
          @vue:unmounted="vm.managers.interaction.clearHighlights()"
        >
          <span>
            {{ model!.label }}
          </span>

          <IconButton
            category="codicon"
            name="trash"
            preset="default"
            class="invisible group-hover/row:visible"
            @click="
              seperateInput = {
                ...seperateInput,
                ligands: seperateInput.ligands.filter(
                  (e) => e.model.ref !== model.model.ref,
                ),
              }
            "
          />
        </li>
      </ul>

      <p
        v-else
        class="text-center italic"
      >
        Nothing selected.
      </p>
    </fieldset>
  </template>
</template>
