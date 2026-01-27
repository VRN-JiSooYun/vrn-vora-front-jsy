<script setup lang="ts">
import { useQuery } from '@pinia/colada'
import { IconButton, PanelSection } from '@vrn-vora-front/components-base'
import { differenceInSeconds, format } from 'date-fns'
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { dockingClient } from '../../clients/DockingClient'
import { useUser } from '../../user/store'
import { useDockingRunning } from '../../queries/docking'
import LoadDialog from './LoadDialog.vue'
import { useDialog } from '../../dialog/useDialog'
import { useNotificationStore } from '../../notification/store'
import { useServiceStatusStore } from '../../status/ServiceStatusStore'
import type { SetMakeFormParams } from './types'

defineProps<{
  setMakeForm?: (params: SetMakeFormParams) => void
}>()

const date = ref(new Date())
const dateInputValue = computed(() => format(date.value, 'yyyy-MM'))

const user = useUser()
const running = useDockingRunning()
const serviceStatus$ = useServiceStatusStore()

const query = useQuery({
  key: () => [
    'docking',
    'jobsonmonth',
    user.id ?? '__undefined_user_id__',
    dateInputValue.value,
  ],
  query: () => {
    if (user.id == null) return Promise.reject('no user id')
    if (serviceStatus$.dockingServerHealth?.isHealthy === false)
      return Promise.reject('docking server down')

    return dockingClient.listMyJobsOnMonth(date.value)
  },
})

const loadDialog = useDialog<string>()

function writeClipboardDohyeonEmail() {
  navigator.clipboard.writeText('dohyeonkim@voronoi.io')
  useNotificationStore().push({
    type: 'success',
    service: 'docking',
    title: 'Dohyeon Email Copied',
  })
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

defineExpose({
  refetch: query.refetch,
})
</script>

<template>
  <PanelSection
    title="jobs"
    :titleBadge="running.data.value?.rows.length ?? 0"
    :minHeight="100"
    :initial="{ open: false, height: 250 }"
  >
    <template #buttons>
      <IconButton
        preset="section-header"
        category="fluent"
        name="arrow-sync-12-filled"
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
              'border-l-neutral-400': job.status === 'running',
              'border-l-green-400': job.status === 'completed',
              'border-l-red-400 disabled:cursor-not-allowed':
                job.status === 'failed',
            }"
            :disabled="job.status === 'failed'"
            @click="job.status === 'completed' && loadDialog.reveal(job.id)"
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

            <details
              v-if="job.status === 'failed' && job.result"
              class="flex flex-col items-start cursor-pointer"
            >
              <summary class="font-semibold text-red-600">
                {{ job.result.error_type }}
              </summary>

              <p class="text-left">
                <span class="italic font-light">
                  {{ job.result.error_message }}
                </span>

                <span class="block mt-1">
                  김도현 연구원에게 Google Chat 문의하세요.
                  <br />
                  <button
                    type="button"
                    class="cursor-copy bg-gray-400/80 p-1 rounded-sm hover:bg-gray-400 hover:active:bg-gray-500 hover:active:text-white"
                    @click.prevent="writeClipboardDohyeonEmail"
                  >
                    Copy
                    <span class="google-sans-code">dohyeonkim@voronoi.io</span>
                  </button>
                </span>
              </p>
            </details>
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

  <LoadDialog
    :dialog="loadDialog"
    :setMakeForm="setMakeForm"
  />
</template>
