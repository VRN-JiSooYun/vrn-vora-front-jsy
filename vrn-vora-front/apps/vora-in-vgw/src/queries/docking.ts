import { defineQuery, useQuery } from '@pinia/colada'
import { watchEffect } from 'vue'
import { dockingClient } from '../clients/DockingClient'
import { useUser } from '../stores/user'

export const useDockingRunning = defineQuery(() => {
  const user = useUser()

  const query = useQuery({
    key: ['docking', 'jobs', 'running'],
    query: () => {
      if (user.id == null) return Promise.reject('no user id')
      return dockingClient.getRunningJobCount(user.id!)
    },
    refetchOnReconnect: true,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
    staleTime: 1000 * 5,
  })

  watchEffect((cleanup) => {
    if (user.id != null) query.refetch()

    const intervalId = setInterval(() => {
      console.log('refetcing')
      query.refresh()
    }, 10000)

    cleanup(() => clearInterval(intervalId))
  })
  return { ...query }
})
