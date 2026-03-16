<script setup lang="ts">
import { PanelBase, PanelSection } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import { vgwClient } from '../clients/VGWClient'
import { useNotificationStore } from '../notification/store'

const vm$ = useVoraMolstar()

function loadRecent(recent: (typeof vm$)['recents'][number]) {
  switch (recent[0]) {
    case 'minkyspick':
      vm$
        .addDataFromUrl(
          vgwClient.getMinkysPickUrl(recent[1], recent[2]),
          recent,
        )
        .catch((error) => {
          useNotificationStore().push({
            type: 'error',
            service: 'voramolstar',
            title: `Failed to load asset`,
            detail: error.message,
          })
        })
      break
    case 'rcsb':
      vm$.addDataFromRCSB(recent[1])

      break
    default:
      break
  }
}
</script>

<template>
  <PanelBase title="History">
    <PanelSection title="SESSION HISTORY" :initial="{ open: false }">
      <div class="px-2.5 py-2 text-[12px] text-white/70">
        Tracked actions: delete/restore, model visibility, tree visibility,
        atom repr, atom color, polymer color, and labels
      </div>

      <div class="px-2.5 pb-2 flex gap-2">
        <button
          type="button"
          class="flex-1 py-1 cursor-pointer text-white bg-black/20 hover:bg-black/35 disabled:opacity-40 disabled:cursor-not-allowed"
          :disabled="!vm$.canUndoSessionHistory"
          @click="vm$.undoSessionHistory()"
        >
          Undo
        </button>
        <button
          type="button"
          class="flex-1 py-1 cursor-pointer text-white bg-black/20 hover:bg-black/35 disabled:opacity-40 disabled:cursor-not-allowed"
          :disabled="!vm$.canRedoSessionHistory"
          @click="vm$.redoSessionHistory()"
        >
          Redo
        </button>
      </div>

      <div class="py-1 w-full flex flex-col gap-1">
        <button
          v-for="entry of [...vm$.sessionHistoryEntries].reverse()"
          :key="entry.id"
          type="button"
          class="w-full flex flex-col items-start text-left text-[13px] px-2.5 py-1 cursor-pointer text-white hover:bg-black/35 hover:active:bg-black/50"
          :class="entry.active ? 'bg-black/45' : 'bg-black/20'"
          @click="vm$.goToSessionHistory(entry.index)"
        >
          <span class="font-bold">{{ entry.title }}</span>
          <span class="text-[11px] text-white/70">
            {{ entry.detail }}
          </span>
          <span class="text-[11px] text-white/60">
            {{ new Date(entry.createdAt).toLocaleTimeString() }}
          </span>
        </button>

        <div
          v-if="vm$.sessionHistoryEntries.length === 0"
          class="px-2.5 py-3 text-[12px] text-white/60"
        >
          No session actions recorded yet.
        </div>
      </div>
    </PanelSection>

    <PanelSection title="RECENTLY OPENED FILES" :initial="{ open: false }">
      <div class="py-1 w-full flex flex-col gap-1">
        <button
          v-for="recent of vm$.recents"
          :key="recent.join('-')"
          type="button"
          class="w-full flex flex-col items-start text-left text-[13px] px-2.5 py-1 cursor-pointer text-white bg-black/20 hover:bg-black/35 hover:active:bg-black/50"
          @click="loadRecent(recent)"
        >
          <template v-if="recent[0] === 'minkyspick'">
            <span> Minky's Pick </span>
            <span class="font-bold">
              {{ `${recent[1].toLocaleUpperCase()} - ${recent[2]}` }}
            </span>
          </template>
          <template v-else-if="recent[0] === 'rcsb'">
            <span> RCSB </span>
            <span class="font-bold">
              {{ `${recent[1]}` }}
            </span>
          </template>
        </button>
      </div>
    </PanelSection>
  </PanelBase>
</template>
