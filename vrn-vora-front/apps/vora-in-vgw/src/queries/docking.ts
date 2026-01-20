import { ref, watch, watchEffect } from 'vue'

import { defineStore } from 'pinia'
import { defineQuery, useQuery } from '@pinia/colada'

import { dockingClient } from '../clients/DockingClient'
import { useUser } from '../user/store'
import { useNotificationStore } from '../notification/store'
import { useServiceStatusStore } from '../status/ServiceStatusStore'
import { useVoraMolstar } from '../voramolstar/store'

export const useDockingJobsInSession = defineStore(
  'docking_jobs_in_session',
  () => {
    const jobs = ref<Set<string>>(new Set())

    return { jobs }
  },
)

export const useDockingRunning = defineQuery(() => {
  const user = useUser()
  const vm$ = useVoraMolstar()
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

  watch(query.data, async (newIds, oldIds) => {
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

    const terminateds = await Promise.all(
      oldIdSet
        .difference(newIdSet)
        .values()
        .map((id) => oldIds?.rows.find((r) => r.id === id))
        .filter((r) => r != null)
        .toArray()
        .map((r) => dockingClient.getJobStatus(r.id)),
    )

    for (const t of terminateds.filter((t) => t.job_status === 'completed')) {
      noti$.push({
        service: 'docking',
        type: 'success',
        title: `Docking Job ${t.job_info.jobname} is completed`,
        duration: 5000,
      })

      if (useDockingJobsInSession().jobs.has(t.job_id)) {
        const res = await dockingClient.getMyJob(t.job_id)
        if (vm$.vm == null || res == null) continue

        const proteinEntry = await dockingClient
          .getJobFile(
            t.job_id,
            res.result.protein.split(`/${t.job_id}/`).at(-1)!,
          )
          .then((file) => vm$.addDataFromFile(file))

        proteinEntry?.models.forEach((m) => m.setModelVisibility(false))

        const ligandFilenames = res.result.ligands.map(
          (l) => l.docked_poses_sdf.split(`/${t.job_id}/`).at(-1)!,
        )

        const joinedLigandText = (
          await Promise.all(
            ligandFilenames.map((filename) =>
              dockingClient
                .getJobFile(t.job_id, filename)
                .then((file) => file.text()),
            ),
          )
        )
          .map((text) => text.trim())
          .join('\n\n$$$$\n')

        const joinedLigandFile = new File(
          [joinedLigandText],
          `docked_ligands_${t.job_info.jobname}.sdf`,
          { type: 'chemical/x-mdl-sdfile' },
        )

        const ligandEntry = await vm$.addDataFromFile(joinedLigandFile)
        ligandEntry?.models.forEach((m) => m.setModelVisibility(false))

        useDockingJobsInSession().jobs.delete(t.job_id)
      }
    }

    for (const t of terminateds.filter((t) => t.job_status === 'failed')) {
      noti$.push({
        service: 'docking',
        type: 'error',
        title: `Docking Job ${t.job_info.jobname} is failed`,
        duration: 5000,
      })
    }
  })

  return { ...query }
})
