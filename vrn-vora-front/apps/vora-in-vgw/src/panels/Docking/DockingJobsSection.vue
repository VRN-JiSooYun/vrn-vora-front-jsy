<script setup lang="ts">
import { useQuery } from '@pinia/colada'
import { IconButton, PanelSection } from '@vrn-vora-front/components-base'
import { differenceInSeconds, format } from 'date-fns'
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { dockingClient } from '../../clients/DockingClient'
import { useUser } from '../../user/store'
import { useLayoutStore } from '../../layout/store'
import { useDockingRunning } from '../../queries/docking'
import Dialog from '../../dialog/Dialog.vue'

const date = ref(new Date())
const dateInputValue = computed(() => format(date.value, 'yyyy-MM'))

const user = useUser()
const running = useDockingRunning()
const layout$ = useLayoutStore()

const query = useQuery({
  key: () => [
    'docking',
    'jobsonmonth',
    user.id ?? '__undefined_user_id__',
    dateInputValue.value,
  ],
  query: () => {
    if (user.id == null) return Promise.reject('no user id')
    return dockingClient.listJobsOnMonth(user.id, date.value)
  },
})

function showDockingJobDialog(jobId: string) {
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

const dialog1open = ref(false)
const dialog2open = ref(false)

setTimeout(() => {
  dialog1open.value = true
  setTimeout(() => {
    dialog2open.value = true
  }, 1000)
}, 1000)

defineExpose({
  refetch: query.refetch,
})
</script>

<template>
  <PanelSection
    title="jobs"
    :titleBadge="running.data.value?.rows.length ?? 0"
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
              if (!isNaN(d)) date = new Date(d)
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
        <div class="mx-2 mb-1 text-sm text-gray-200">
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
            @click="showDockingJobDialog(job.id)"
          >
            <div class="text-sm font-semibold">
              {{ job.name }}
            </div>
            <p class="text-[12px]">
              <time>
                {{
                  format(
                    new Date(job.created_at + 'Z'),
                    'yyyy-MM-dd (EEE) HH:mm:ss',
                  )
                }}
              </time>

              <span class="ml-1 capitalize inline-block">
                {{ job.status }}
              </span>

              <span
                v-if="job.ended_at"
                :title="new Date(job.ended_at + 'Z').toISOString()"
              >
                after
                {{
                  differenceInSeconds(
                    new Date(job.ended_at + 'Z'),
                    new Date(job.created_at + 'Z'),
                  )
                }}s
              </span>
            </p>
          </button>
        </div>

        <div
          v-else
          class="pt-4 text-sm text-center text-white/80"
        >
          No Jobs
        </div>
      </div>
    </section>
  </PanelSection>

  <Dialog
    v-if="dialog1open"
    title="dialog 1"
  >
  </Dialog>
  <Dialog
    v-if="dialog2open"
    title="dialog 2"
  >
  </Dialog>
</template>
