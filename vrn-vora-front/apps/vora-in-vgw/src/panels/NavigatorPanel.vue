<script setup lang="ts">
import {
  IconButton,
  PanelBase,
  PanelSection,
} from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../stores/VoraMolstar'
import { shallowRef, onBeforeUnmount } from 'vue'
import type { VoraStructureEntry } from '@vrn-vora-front/components-molstar'

const vm$ = useVoraMolstar()

const entries = shallowRef<VoraStructureEntry[]>(
  vm$.vm!.managers.structure.entries,
)
const changed$ = vm$.vm!.managers.structure.changed.subscribe(() => {
  entries.value = vm$.vm!.managers.structure.entries.slice()
})

onBeforeUnmount(() => {
  changed$.unsubscribe()
})
</script>

<template>
  <PanelBase title="Navigator">
    <PanelSection title="ENTRY LIST">
      <div
        v-for="entry in entries"
        :key="entry.data.obj!.id"
        class="px-2 py-1"
      >
        {{ entry.data.obj!.label }}

        <IconButton
          preset="default"
          category="codicon"
          name="trash"
          class="float-right"
          @click="entry.delete()"
        />
        <IconButton
          preset="default"
          category="codicon"
          :name="entry.data.cell?.state.isHidden ? 'eye-closed' : 'eye'"
          class="float-right"
          @click="entry.toggleVisiblity()"
        />
      </div>
    </PanelSection>
    <PanelSection title="ENTITIES">
      <div
        v-for="entry in entries"
        :key="entry.data.obj!.id"
      >
        <div class="px-2 py-[1px] pl-2">
          {{ entry.data.obj!.label }}
        </div>

        <template v-if="entry.protein.chains.size > 0">
          <div class="px-2 py-[1px] pl-3">PROTEIN</div>

          <template
            v-for="[chain, component] of entry.protein.chains"
            :key="chain"
          >
            <div class="px-2 py-[1px] pl-4">
              Chain {{ chain }} | AR
              {{ component.component.data?.atomicResidueCount }} | EC
              {{ component.component.data?.elementCount }} | UEC
              {{ component.component.data?.uniqueElementCount }}

              <div
                v-for="{ residue } of component.residues"
                :key="residue.authSeqId"
                class="px-2 py-[1px] pl-5"
              >
                {{ residue.chain }} | {{ residue.labelCompId }}
                {{ residue.authSeqId }} |
                {{ residue.elements.length }}
                <div class="text-xs">
                  {{ residue.elements.map((e) => e.labelAtomId).join('_') }}
                </div>
              </div>
            </div>
          </template>
        </template>

        {{ console.log('hihi', entry.lipid) }}
        <template v-if="entry.lipid.chains.size > 0">
          <div class="px-2 py-[1px] pl-3">LIPID</div>

          <template
            v-for="[chain, component] of entry.lipid.chains"
            :key="chain"
          >
            <div class="px-2 py-[1px] pl-4">
              Chain {{ chain }} | AR
              {{ component.component.data?.atomicResidueCount }} | EC
              {{ component.component.data?.elementCount }} | UEC
              {{ component.component.data?.uniqueElementCount }}

              <div
                v-for="{ residue } of component.residues"
                :key="residue.authSeqId"
                class="px-2 py-[1px] pl-5"
              >
                {{ residue.chain }} | {{ residue.labelCompId }}
                {{ residue.authSeqId }} |
                {{ residue.elements.length }}
                <div class="text-xs">
                  {{ residue.elements.map((e) => e.labelAtomId).join('_') }}
                </div>
              </div>
            </div>
          </template>
        </template>
      </div>
    </PanelSection>
  </PanelBase>
</template>
