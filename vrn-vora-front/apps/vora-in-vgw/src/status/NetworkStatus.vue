<script setup lang="ts">
import { useEventListener, useNetwork } from '@vueuse/core'
import { useNotificationStore } from '../stores/notification'
import { watchEffect } from 'vue'
import { IconifyIcon } from '@vrn-vora-front/components-base'

const network = useNetwork()
const noti$ = useNotificationStore()

let offlineNotiId: string | null = null
useEventListener(window, 'online', () => {
  if (offlineNotiId) {
    noti$.remove(offlineNotiId)
    offlineNotiId = null
  }

  noti$.push({
    type: 'success',
    service: 'network',
    title: 'You are back online',
    detail: 'Internet connection is restored.',
    duration: 3000,
  })
})
useEventListener(window, 'offline', () => {
  if (offlineNotiId) {
    noti$.remove(offlineNotiId)
    offlineNotiId = null
  }

  offlineNotiId = noti$.push({
    type: 'error',
    service: 'network',
    title: 'You are offline',
    detail: 'Internet connection is lost.',
    duration: 10000,
  })
})

watchEffect(() => {
  if (network.isOnline && offlineNotiId) {
    noti$.remove(offlineNotiId)
    offlineNotiId = null
  }
})
</script>

<template>
  <div :title="network.isOnline.value ? 'Online' : 'Offline'">
    <IconifyIcon
      collection="mdi"
      :name="network.isOnline.value ? 'lan-connect' : 'lan-disconnect'"
      class="text-white"
    />
  </div>
</template>
