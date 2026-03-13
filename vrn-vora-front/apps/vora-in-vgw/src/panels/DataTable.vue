<script setup lang="ts">
import { computed, useTemplateRef, watch } from 'vue'
import { IconButton, IconifyIcon } from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../voramolstar/store'
import type { ModelFormat } from 'molstar/lib/mol-model-formats/format'
import type { SdfFileCompound } from 'molstar/lib/mol-io/reader/sdf/parser'
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import type { VoraModel } from '@vrn-vora-front/components-molstar'
import { useList } from '../list/store'
import { vClickOrDblclick } from '../utils/directives/clickOrDblclick'

const vm$ = useVoraMolstar()
const list$ = useList()
const rows = computed(() =>
  vm$.entries
    .filter((e) => e.format === 'sdf')
    .flatMap((entry) =>
      entry.models.map((model) => {
        const sdf = model.model.data?.sourceData as ModelFormat<SdfFileCompound>

        const keys = sdf.data.dataItems.dataHeader.toArray() as string[]
        const values = sdf.data.dataItems.data.toArray() as string[]

        const angleContentRegex = /<([^<>]+)>/
        const kvs = keys.map((k, i) => {
          const extracted = k.match(angleContentRegex)

          const key = (extracted ? (extracted[1] ?? '') : '').trim()
          const value = (values[i] ?? '').trim()

          return { key, value }
        })

        return {
          model,
          kvs,
        }
      }),
    ),
)

const tableRef = useTemplateRef('tableRef')

let lastClickedInclude = null as VoraModel | null
watch(rows, () => {
  if (lastClickedInclude != null) {
    const lastRef = lastClickedInclude.model.ref
    if (!rows.value.some((r) => r.model.model.ref === lastRef))
      lastClickedInclude = null
  }
})

function handleIncludeCtrlClick(model: VoraModel) {
  void vm$.withSessionHistory('모델 표시 전환', async () => {
    await model.setModelVisibility(!model.modelVisible)
  })
  lastClickedInclude = model
}
function handleIncludeShiftClick(model: VoraModel) {
  if (lastClickedInclude == null) {
    handleIncludeClick(model)
    return
  }
  const lastIndex = list$.rows.findIndex(
    (r) => r.id === lastClickedInclude?.model.ref,
  )
  const currentIndex = list$.rows.findIndex((r) => r.id === model.model.ref)
  if (lastIndex === -1 || currentIndex === -1) {
    handleIncludeClick(model)
    return
  }
  const [start, end] = [lastIndex, currentIndex].sort((a, b) => a - b) as [
    number,
    number,
  ]

  void vm$.withSessionHistory('모델 표시 범위 확장', async () => {
    for (const r of list$.rows.slice(start, end + 1)) {
      switch (r.type) {
        case 'entry-singlemodel':
        case 'model':
          await r.model.setModelVisibility(true)
      }
    }
  })

  // if (row.type === 'entry-multimodel')
  //   for (const m of row.entry.models) m.setModelVisibility(true)

  lastClickedInclude = model
}
function handleIncludeDblClick(model: VoraModel) {
  const modelRef = model.model.ref
  if (list$.pinneds.has(modelRef)) {
    list$.pinneds.delete(modelRef)
  } else {
    if (model.modelVisible === false) {
      void vm$.withSessionHistory('모델 고정 표시', async () => {
        await model.setModelVisibility(true)
      })
    }
    list$.pinneds.add(modelRef)
  }

  lastClickedInclude = model
}
function handleIncludeClick(model: VoraModel) {
  void vm$.withSessionHistory('모델 단독 표시', async () => {
    for (const row of list$.rows
      .filter((candidate) => candidate.type !== 'entry-multimodel')
      .filter((candidate) => list$.pinneds.has(candidate.id) === false)) {
      await row.model.setModelVisibility(false)
    }

    await model.setModelVisibility(true)
  })

  lastClickedInclude = model
}

function scrollIntoModelRef(modelRef: string) {
  if (tableRef.value == null) return

  const targetRow = tableRef.value.querySelector(
    `tr.datatable-row[data-model-ref="${modelRef}"]`,
  ) as HTMLTableRowElement | null

  if (targetRow == null) return

  targetRow.scrollIntoView({
    block: 'center',
    // @ts-expect-error contaienr option is not yet in TS defs
    // https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView#container
    container: 'nearest',
  })
}

function handleMoveIncludeToTop() {
  if (rows.value.length === 0) return

  const first = rows.value.at(0)!
  void vm$.withSessionHistory('모델 첫 행으로 이동', async () => {
    for (const row of rows.value.filter(
      (r, i) =>
        r.model.modelVisible &&
        !list$.pinneds.has(r.model.model.ref) &&
        i !== 0,
    )) {
      await row.model.setModelVisibility(false)
    }

    await first.model.setModelVisibility(true)
    scrollIntoModelRef(first.model.model.ref)
  })

  lastClickedInclude = first.model
}
function handleMoveIncludeUp() {
  // init if In not exist
  if (lastClickedInclude == null) {
    if (rows.value.length === 0) return
    else {
      const last = rows.value.at(-1)!
      void vm$.withSessionHistory('모델 위로 이동', async () => {
        await last.model.setModelVisibility(true)
      })
      lastClickedInclude = last.model
      return
    }
  }

  const rowIndex = rows.value.findIndex(
    (r) => r.model.model.ref === lastClickedInclude!.model.ref,
  )

  if (rowIndex === -1) return

  // 끈다
  if (list$.pinneds.has(lastClickedInclude.model.ref) === false) {
    void vm$.withSessionHistory('모델 위로 이동', async () => {
      await lastClickedInclude!.setModelVisibility(false)
      const nextInRow = rows.value.at(rowIndex - 1)!
      await nextInRow.model.setModelVisibility(true)
      scrollIntoModelRef(nextInRow.model.model.ref)
    })
  } else {
    const nextInRow = rows.value.at(rowIndex - 1)!
    void vm$.withSessionHistory('모델 위로 이동', async () => {
      await nextInRow.model.setModelVisibility(true)
      scrollIntoModelRef(nextInRow.model.model.ref)
    })
  }
  const nextInRow = rows.value.at(rowIndex - 1)!

  lastClickedInclude = nextInRow.model
}
function handleMoveIncludeDown() {
  // init if In not exist
  if (lastClickedInclude == null) {
    if (rows.value.length === 0) return
    else {
      const first = rows.value.at(0)!
      void vm$.withSessionHistory('모델 아래로 이동', async () => {
        await first.model.setModelVisibility(true)
      })
      lastClickedInclude = first.model
      return
    }
  }

  const rowIndex = rows.value.findIndex(
    (r) => r.model.model.ref === lastClickedInclude!.model.ref,
  )

  if (rowIndex === -1) return

  // 끈다
  if (list$.pinneds.has(lastClickedInclude.model.ref) === false) {
    void vm$.withSessionHistory('모델 아래로 이동', async () => {
      await lastClickedInclude!.setModelVisibility(false)
      const nextInRow = rows.value.at((rowIndex + 1) % rows.value.length)!
      await nextInRow.model.setModelVisibility(true)
      scrollIntoModelRef(nextInRow.model.model.ref)
    })
  } else {
    const nextInRow = rows.value.at((rowIndex + 1) % rows.value.length)!
    void vm$.withSessionHistory('모델 아래로 이동', async () => {
      await nextInRow.model.setModelVisibility(true)
      scrollIntoModelRef(nextInRow.model.model.ref)
    })
  }
  const nextInRow = rows.value.at((rowIndex + 1) % rows.value.length)!

  lastClickedInclude = nextInRow.model
}
function handleMoveIncludeToBottom() {
  if (rows.value.length === 0) return

  const last = rows.value.at(-1)!
  void vm$.withSessionHistory('모델 마지막 행으로 이동', async () => {
    for (const row of rows.value.filter(
      (r, i) =>
        r.model.modelVisible &&
        !list$.pinneds.has(r.model.model.ref) &&
        i !== rows.value.length - 1,
    )) {
      await row.model.setModelVisibility(false)
    }

    await last.model.setModelVisibility(true)
    scrollIntoModelRef(last.model.model.ref)
  })

  lastClickedInclude = last.model
}

function setStars(model: VoraModel, stars: 0 | 1 | 2 | 3) {
  const current = model.metadata.stars

  if (current === stars) {
    model.setStars(0)
  } else {
    model.setStars(stars)
  }
}
</script>

<template>
  <div
    class="w-full h-full flex flex-row google-sans-code"
    @keyup.up.ctrl.exact="handleMoveIncludeToTop"
    @keyup.up.exact="handleMoveIncludeUp"
    @keydown.up.prevent
    @keyup.down.exact="handleMoveIncludeDown"
    @keydown.down.prevent
    @keyup.down.ctrl.exact="handleMoveIncludeToBottom"
  >
    <div class="flex flex-col items-stretch mt-6">
      <IconButton
        class="bg-gray-300 py-1 rounded-none! text-black!"
        preset="toolbar"
        category="mdi"
        name="arrow-collapse-up"
        title="Move In Top"
        @click="handleMoveIncludeToTop"
      />
      <IconButton
        class="bg-gray-300 py-1 rounded-none! text-black!"
        preset="toolbar"
        category="mdi"
        name="arrow-up"
        title="Move In Top"
        @click="handleMoveIncludeUp"
      />
      <IconButton
        class="bg-gray-300 py-1 rounded-none! text-black!"
        preset="toolbar"
        category="mdi"
        name="arrow-down"
        title="Move In "
        @click="handleMoveIncludeDown"
      />
      <IconButton
        class="bg-gray-300 py-1 rounded-none! text-black!"
        preset="toolbar"
        category="mdi"
        name="arrow-collapse-down"
        title="Move In Top"
        @click="handleMoveIncludeToBottom"
      />
    </div>
    <OverlayScrollbarsComponent
      :defer="true"
      :options="{
        scrollbars: {
          autoHide: 'never',
        },
      }"
      class="flex-1 h-full max-h-full overflow-auto"
    >
      <table
        ref="tableRef"
        class="table-fixed border-collapse text-xs select-text"
      >
        <thead class="sticky z-10 top-0 bg-gray-600 text-white font-normal">
          <tr class="divide-x divide-white/20">
            <!-- CATEGORY: LIST START -->
            <th class="w-10 py-1 font-normal">Row</th>
            <th class="w-8 py-1 font-normal">In</th>
            <!-- overflow-auto must be follewed with resize -->
            <th class="resize-x overflow-auto py-1 font-normal w-[200px]">
              Title
            </th>
            <th class="w-16 py-1 font-normal">Stars</th>
            <!-- CATEGORY: LIST END -->

            <!-- CATEGORY: DOCKING START -->
            <th
              class="w-22 py-1 font-normal bg-gray-500"
              title="Docking Cluster"
            >
              Cluster
            </th>
            <th
              class="w-16 py-1 font-normal bg-gray-500"
              title="Docking Rank"
            >
              Rank
            </th>
            <th
              class="w-28 py-1 font-normal bg-gray-500"
              title="Docking Score: Smaller is better"
            >
              Docking Score
            </th>
            <th
              class="w-22 py-1 font-normal bg-gray-500"
              title="Pose Score: Bigger is better"
            >
              Pose Score
            </th>
            <th
              class="w-16 py-1 font-normal bg-gray-500"
              title="Docking Protein"
            >
              Protein
            </th>
            <th
              class="w-16 py-1 font-normal bg-gray-500"
              title="Docking Program"
            >
              Program
            </th>
            <!-- CATEGORY: DOCKING END -->
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(row, i) in rows"
            :key="row.model.model.ref"
            :data-model-ref="row.model.model.ref"
            class="datatable-row h-5 max-h-5 odd:bg-white/10 even:bg-white/30 hover:bg-white/50 *:px-2 *:overflow-clip"
          >
            <td
              data-target-header="row"
              class="text-right"
            >
              {{ i + 1 }}
            </td>
            <td
              data-target-header="in"
              class="text-center"
            >
              <!-- {{ row.model.modelVisible }} -->
              <div
                v-click-or-dblclick.stop="{
                  click: (event) => {
                    switch (true) {
                      case event.ctrlKey && event.shiftKey:
                        return
                      case event.ctrlKey:
                        return handleIncludeCtrlClick(row.model)
                      case event.shiftKey:
                        return handleIncludeShiftClick(row.model)
                      default:
                        return handleIncludeClick(row.model)
                    }
                  },
                  dblclick: (event) => {
                    handleIncludeDblClick(row.model)
                  },
                }"
                class="w-full h-full relative text-base cursor-pointer"
              >
                <IconifyIcon
                  class="text-blue-600"
                  collection="codicon"
                  :name="
                    row.model.modelVisible
                      ? 'circle-large-filled'
                      : 'circle-large'
                  "
                />
                <IconifyIcon
                  v-if="list$.pinneds.has(row.model.model.ref)"
                  class="absolute left-1/2 top-1/2 -translate-1/2 text-white text-[10px] pointer-events-none"
                  collection="bi"
                  name="pin-fill"
                />
              </div>
            </td>
            <td data-target-header="title">
              <span
                class="inline-block w-full overflow-visible"
                :title="row.model.label"
              >
                {{ row.model.label }}
              </span>
            </td>
            <td
              data-target-header="stars"
              class="min-w-0"
            >
              <div class="flex flex-row justify-center gap-0.5 text-[16px]">
                <IconifyIcon
                  v-for="n in 3"
                  :key="n"
                  collection="fluent"
                  name="star-12-filled"
                  class="hover:text-orange-300 cursor-pointer"
                  :class="{
                    'text-orange-400': row.model.metadata.stars >= n,
                    'text-white': row.model.metadata.stars < n,
                  }"
                  @click="setStars(row.model, n as 0 | 1 | 2 | 3)"
                />
              </div>
            </td>
            <td data-target-header="cluster">
              {{
                row.kvs.find((kv) => kv.key === 'docking_cluster')?.value ?? ''
              }}
            </td>
            <td
              data-target-header="rank"
              class="text-right"
            >
              {{
                row.kvs.find((kv) => kv.key === 'docking_pose_rank')?.value ??
                ''
              }}
            </td>
            <td
              data-target-header="docking_score"
              class="text-right"
              :title="
                row.kvs.find((kv) => kv.key === 'docking_score')?.value ?? ''
              "
            >
              {{
                row.kvs.find((kv) => kv.key === 'docking_score')?.value
                  ? parseFloat(
                      row.kvs.find((kv) => kv.key === 'docking_score')!.value!,
                    ).toFixed(2)
                  : ''
              }}
            </td>
            <td
              data-target-header="pose_score"
              class="text-right"
              :title="
                row.kvs.find((kv) => kv.key === 'pose_score')?.value ?? ''
              "
            >
              {{
                row.kvs.find((kv) => kv.key === 'pose_score')?.value
                  ? parseFloat(
                      row.kvs.find((kv) => kv.key === 'pose_score')!.value!,
                    ).toFixed(2)
                  : ''
              }}
            </td>
            <td data-target-header="protein">
              {{
                row.kvs.find((kv) => kv.key === 'docking_protein')?.value ?? ''
              }}
            </td>
            <td data-target-header="program">
              {{
                row.kvs.find((kv) => kv.key === 'docking_program')?.value ?? ''
              }}
            </td>
          </tr>
        </tbody>
      </table>
    </OverlayScrollbarsComponent>
  </div>
</template>
