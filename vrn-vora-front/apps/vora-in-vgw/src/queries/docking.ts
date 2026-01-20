import { defineQuery, useQuery } from '@pinia/colada'
import { watch, watchEffect } from 'vue'
import { dockingClient } from '../clients/DockingClient'
import { useUser } from '../user/store'
import { useNotificationStore } from '../notification/store'
import { useServiceStatusStore } from '../status/ServiceStatusStore'

export const useDockingRunning = defineQuery(() => {
  const user = useUser()
  const noti$ = useNotificationStore()
  const serviceStatus$ = useServiceStatusStore()

  const query = useQuery({
    key: ['docking', 'jobs', 'running'],
    query: () => {
      if (user.id == null) return Promise.reject('no user id')
      if (serviceStatus$.dockingServerHealth?.isHealthy === false)
        return Promise.reject('docking server down')

      return dockingClient.getMyJobsOnRunning()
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

    Promise.all(
      oldIdSet
        .difference(newIdSet)
        .values()
        .map((id) => oldIds?.rows.find((r) => r.id === id))
        .filter((r) => r != null)
        .toArray()
        .map((r) => dockingClient.getJobStatus(r.id)),
    ).then((terminateds) => {
      for (const t of terminateds) {
        if (t.job_status === 'completed') {
          noti$.push({
            service: 'docking',
            type: 'success',
            title: `Docking Job ${t.job_info.jobname} is completed`,
            duration: 5000,
          })
        } else if (t.job_status === 'failed') {
          noti$.push({
            service: 'docking',
            type: 'error',
            title: `Docking Job ${t.job_info.jobname} is failed`,
            duration: 5000,
          })
        }
      }
    })
  })

  return { ...query }
})
