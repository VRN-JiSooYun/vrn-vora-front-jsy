import { defineQuery, useQuery } from '@pinia/colada'
import { watch, watchEffect } from 'vue'
import { dockingClient } from '../clients/DockingClient'
import { useUser } from '../stores/user'
import { useNotificationStore } from '../stores/notification'

export const useDockingRunning = defineQuery(() => {
  const user = useUser()
  const noti$ = useNotificationStore()

  const query = useQuery({
    key: ['docking', 'jobs', 'running'],
    query: () => {
      if (user.id == null) return Promise.reject('no user id')
      return dockingClient.getRunningJobs(user.id!)
    },
    refetchOnReconnect: true,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
    staleTime: 1000 * 5,
  })

  watchEffect((cleanup) => {
    if (user.id != null) query.refetch()

    const intervalId = setInterval(() => query.refresh(), 2000)
    cleanup(() => clearInterval(intervalId))
  })

  watch(query.data, (newIds, oldIds) => {
    const newIdSet = new Set(newIds?.rows.map((r) => r.id) ?? [])
    const oldIdSet = new Set(oldIds?.rows.map((r) => r.id) ?? [])
    const intersection = newIdSet.intersection(oldIdSet)

    if (
      newIdSet.size === intersection.size &&
      oldIdSet.size === intersection.size
    ) {
      // no difference
      return
    }

    const terminated = oldIdSet
      .difference(newIdSet)
      .values()
      .map((id) => oldIds?.rows.find((r) => r.id === id))
      .filter((r) => r != null)
      .toArray()

    if (terminated.length > 0)
      noti$.push({
        service: 'docking',
        type: 'info',
        title: `${terminated.length} Docking Job${terminated.length > 2 ? 's' : ''} terminated`,
        detail: `${terminated.map((r) => r.name).join(', ')}`,
        duration: 5000,
      })
  })

  return { ...query }
})
