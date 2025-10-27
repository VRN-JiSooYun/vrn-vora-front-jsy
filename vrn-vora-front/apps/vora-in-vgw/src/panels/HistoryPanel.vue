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
    <PanelSection title="RECENTLY OPENED FILES">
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
