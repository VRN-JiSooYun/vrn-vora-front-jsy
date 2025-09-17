<script setup lang="ts">
import { useQuery } from '@pinia/colada'
import { IconButton, PanelSection } from '@vrn-vora-front/components-base'
import { differenceInSeconds, format } from 'date-fns'
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { dockingClient } from '../../clients/DockingClient'
import { useUser } from '../../stores/user'
import { useLayoutStore } from '../../stores/layout'

const date = ref(new Date())
const dateInputValue = computed(() => format(date.value, 'yyyy-MM'))

const user = useUser()
const layout$ = useLayoutStore()

const query = useQuery({
  key: () => [
    'docking',
    'jobsonday',
    user.id ?? '__undefined_user_id__',
    dateInputValue.value,
  ],
  query: () => {
    if (user.id == null) return Promise.reject('no user id')
    return dockingClient.listJobsOnMonth(user.id, date.value)
  },
})

function showDockingJobDetail(jobId: string) {
  // TODO : something on canvas

  layout$.layout.bottomPanel.activeDetail = { id: jobId }
  layout$.layout.bottomPanel.active = 'dockingjob'
  layout$.layout.bottomPanel.open = true
}

onMounted(() => {
  const intervalId = setInterval(() => {
    if (document.visibilityState === 'visible') {
      console.log('Refetcing Docking jobs...')
      query.refetch()
    }
  }, 10 * 1000)

  onUnmounted(() => clearInterval(intervalId))
})
</script>

<template>
  <PanelSection
    title="jobs"
    :minHeight="100"
    :initial="{ open: false }"
  >
    <template #buttons>
      <IconButton
        preset="section-header"
        category="codicon"
        name="refresh"
        title="Refresh"
        :class="{ 'animate-spin': query.asyncStatus.value === 'loading' }"
        @click="query.refetch()"
      />
    </template>

    <div class="my-3 flex flex-row items-center justify-center gap-2">
      <IconButton
        preset="default"
        category="codicon"
        name="triangle-left"
        title="Previous Month"
        @click="date = new Date(date.getFullYear(), date.getMonth() - 1, 1)"
      />
      <input
        type="month"
        class="px-2 rounded-xl bg-black/20"
        :value="dateInputValue"
        @input="
          (e) => {
            const value = (e.target as HTMLInputElement)?.value
            if (typeof value === 'string') {
              const d = Date.parse(value)
              if (!isNaN(d)) {
                date = new Date(d)
              }
            }
          }
        "
      />

      <IconButton
        preset="default"
        category="codicon"
        name="triangle-right"
        title="Next Month"
        @click="date = new Date(date.getFullYear(), date.getMonth() + 1, 1)"
      />
    </div>

    <section>
      <div v-if="query.status.value === 'error'">
        Error: {{ query.error.value?.message }}
      </div>
      <div v-else-if="query.data.value">
        <div class="ml-1 mb-1 text-sm text-gray-700">
          Total {{ query.data.value.row_count }} Job{{
            query.data.value.row_count > 1 ? 's' : undefined
          }}
        </div>
        <div
          v-if="query.data.value.rows.length > 0"
          class="divide-y divide-row divide-white/20"
        >
          <button
            v-for="job of query.data.value.rows"
            :key="job.id"
            type="button"
            class="w-full cursor-pointer p-1 pl-2 text-xs border-l-8 bg-white/40 hover:bg-white/60 flex flex-col items-start gap-1"
            :class="{
              'border-l-neutral-600': job.status === 'running',
              'border-l-green-600': job.status === 'completed',
              'border-l-red-600': job.status === 'failed',
            }"
            @click="showDockingJobDetail(job.id)"
          >
            <div class="text-sm font-semibold">
              {{ job.name }}
            </div>
            <div class="text-xs">
              <span :title="new Date(job.created_at).toISOString()">
                {{
                  format(new Date(job.created_at + 'Z'), 'yyyy-MM-dd HH:mm:ss')
                }}
                {{
                  job.ended_at
                    ? `(${differenceInSeconds(
                        new Date(job.ended_at),
                        new Date(job.created_at),
                      )}s)`
                    : ''
                }}
              </span>
              <span
                v-if="job.status === 'failed'"
                class="ml-1"
              >
                Failed
              </span>
            </div>
          </button>
        </div>

        <div
          v-else
          class="pt-2 text-sm text-center text-white/80"
        >
          No Jobs
        </div>
      </div>
    </section>
  </PanelSection>
</template>
