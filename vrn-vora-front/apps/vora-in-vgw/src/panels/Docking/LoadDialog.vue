<script setup lang="ts">
import { useQuery } from '@pinia/colada'
import Dialog from '../../dialog/Dialog.vue'
import type { useDialog } from '../../dialog/useDialog'
import { computed, ref, watchEffect } from 'vue'
import { useUser } from '../../user/store'
import { dockingClient } from '../../clients/DockingClient'
import { AgGridVue } from 'ag-grid-vue3'
import {
  type FirstDataRenderedEvent,
  type SelectionChangedEvent,
  type GridApi,
  type GridReadyEvent,
} from 'ag-grid-community'
import { useVoraMolstar } from '../../voramolstar/store'
import { useNotificationStore } from '../../notification/store'
import { AgGridTheme } from '../../ag-grid-vue/config'
import type { SetMakeFormParams } from './types'
import MoleculeStructure from '../../rdkit/MoleculeStructure.vue'
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import { IconifyIcon } from '@vrn-vora-front/components-base'

const props = defineProps<{
  dialog: ReturnType<typeof useDialog<string, unknown, unknown>>
  setMakeForm?: (params: SetMakeFormParams) => void
}>()

const user = useUser()
const vm$ = useVoraMolstar()
const noti$ = useNotificationStore()

const jobId = ref<string | null>(null)

const query = useQuery({
  key: () => [
    'docking',
    'LoadDialog',
    user.id ?? '__undefined_user_id__',
    jobId.value,
  ],
  query: () => {
    if (user.id == null) return Promise.reject('no user id')
    if (jobId.value == null) return Promise.reject('no job id')
    return dockingClient.getMyJob(jobId.value)
  },
  refetchOnWindowFocus: false,
})

const currentTab = ref<'result' | 'parameters'>('result')

const proteins = computed(() => {
  const data = query.data.value
  if (data == null) return []

  // FUTURE: support multiple proteins
  return [
    {
      id: data.result.protein,
      jobId: data.id,
      filename: data.result.protein.split(`/${data.id}/`).at(-1)!,
      name: data.result.protein.split(`/${data.id}/`).at(-1)!,
    },
  ]
})
const selectedProteins = ref<(typeof proteins)['value']>([])

const poses = computed(() => {
  const data = query.data.value
  if (data == null) return []

  return data.result.ligands
    ? data.result.ligands.flatMap((ligand) =>
        ligand.results.map((res) => ({
          id: `${ligand.name}_${ligand.smiles}_${res.rank}_${res.run_id}_${res.cluster}`,
          jobId: data!.id,
          filename: res.docked_sdf.split(`/${data.id}/`).at(-1)!,
          name: ligand.name,
          smiles: ligand.smiles,
          docked_poses_sdf: ligand.docked_poses_sdf,
          ...res,
        })),
      )
    : []
})
const selectedPoses = ref<(typeof poses)['value']>([])

const uniqueLigands = computed(() => {
  const data = query.data.value
  if (data == null || data.result.ligands == null) return []
  return data.result.ligands.map((l) => ({ name: l.name, smiles: l.smiles }))
})

const selectedLigandNames = computed(() =>
  Array.from(new Set(selectedPoses.value.map((p) => p.name))),
)

const posesGridApi = ref<GridApi | null>(null)
const onPosesGridReady = (event: GridReadyEvent) => {
  posesGridApi.value = event.api
  event.api.sizeColumnsToFit()
}

function toggleLigandSelection(ligandName: string) {
  if (posesGridApi.value == null) return

  const isSelected = selectedLigandNames.value.includes(ligandName)
  let firstMatchingIndex: number | null = null

  posesGridApi.value.forEachNode((node) => {
    if (node.data.name === ligandName) {
      node.setSelected(!isSelected)
      if (firstMatchingIndex === null && node.rowIndex !== null) {
        firstMatchingIndex = node.rowIndex
      }
    }
  })

  if (firstMatchingIndex !== null) {
    posesGridApi.value.ensureIndexVisible(firstMatchingIndex, 'top')
  }
}

props.dialog.onReveal((next) => (jobId.value = next))

function copyToClipboard(text: string, label: string) {
  navigator.clipboard.writeText(text).then(() => {
    noti$.push({
      service: 'docking',
      type: 'success',
      title: 'Copied to Clipboard',
      detail: `${label} has been copied to clipboard.`,
      duration: 2000,
    })
  })
}

props.dialog.onConfirm(async () => {
  if (currentTab.value === 'result') {
    const name = query.data.value?.name

    if (vm$.vm == null || name == null) return

    try {
      const proteinFilesP = Promise.all(
        selectedProteins.value.map((p) =>
          dockingClient.getJobFile(p.jobId, p.filename),
        ),
      )

      const posesCombinedFileP = Promise.all(
        selectedPoses.value.map((p) =>
          dockingClient.getJobFile(p.jobId, p.filename),
        ),
      )
        .then((files) => Promise.all(files.map((f) => f.text())))
        .then((texts) => {
          const combined = texts
            .flatMap((c) => c.split('$$$$\n'))
            .map((c) => c.trim())
            .filter((c) => c.length > 0)
            .join('\n\n$$$$\n') // CAUTION: molblock follow very next line of $$$$

          return new File([combined], `${name}_poses.sdf`, {
            type: 'chemical/x-mdl-sdfile',
          })
        })

      const [proteinFiles, posesCombinedFile] = await Promise.all([
        proteinFilesP,
        posesCombinedFileP,
      ])

      for (const file of proteinFiles.concat(posesCombinedFile)) {
        const entry = await vm$.addDataFromFile(file)
        entry?.models.forEach((m) => m.setModelVisibility(false))
      }

      noti$.push({
        service: 'docking',
        type: 'success',
        title: 'Docking Job Result Loaded',
        detail: `Loaded ${selectedProteins.value.length} protein(s) and ${selectedPoses.value.length} pose(s) from Docking Job "${name}"`,
        duration: 5000,
      })
    } catch (e) {
      noti$.push({
        service: 'docking',
        type: 'error',
        title: 'Fail on Docking Job Result Loaded',
        detail: String(e),
        duration: 5000,
      })
    }
    return
  }

  if (currentTab.value === 'parameters' && query.data.value) {
    const res = query.data.value

    const filename = res.original_pdb.split(`/${res.id}/`).at(-1)!
    const file = await dockingClient.getJobFile(res.id, filename)

    const entry = await vm$.addDataFromFile(file)
    if (entry == null) {
      // TODO notification
      // return
    }

    const NeutralPH = 7.4
    props.setMakeForm?.({
      program: res.params.program as 'autodock_gpu' | 'glide',
      proteinChains: res.params.protein.chain_ids.map((chain) => ({
        id: entry!.data.ref + '____' + chain,
        chain,
        entryRef: entry!.data.ref,
      })),
      ligands: res.params.ligands.map((ligand) => ({
        name: ligand.name,
        smiles: ligand.smiles,
        ph: NeutralPH,
        pkaAdjust: false,
      })),
      dockingBox: {
        centerX: res.params.gridbox.center_x,
        centerY: res.params.gridbox.center_y,
        centerZ: res.params.gridbox.center_z,
        width: res.params.gridbox.size_x,
        height: res.params.gridbox.size_y,
        depth: res.params.gridbox.size_z,
      },
      pose: res.params.nrun,
      jobName: res.name + '_copied',
    })

    currentTab.value = 'result' // reset tab to result

    return
  }
})

watchEffect(() => {
  if (props.dialog.isRevealed.value === false) jobId.value = null
})
</script>

<template>
  <Dialog
    title="Load from Docking Job"
    :dialog="dialog"
    class="w-[50vw] min-w-[500px] max-w-[800px] h-[90vh] min-h-[400px] max-h-[820px]"
  >
    <div
      v-if="jobId !== null && query.data.value"
      class="w-full h-full overflow-x-auto p-2 flex flex-col gap-2"
    >
      <div
        class="flex flex-row justify-between items-baseline border-b border-black/10 pb-1"
      >
        <h1
          class="text-xl font-bold cursor-pointer hover:text-blue-600 transition-colors"
        >
          {{ query.data.value ? ' ' + query.data.value.name : '' }}
        </h1>

        <div
          v-if="query.data.value?.program"
          class="flex flex-row items-baseline gap-2 cursor-pointer group"
        >
          <h2
            class="text-l font-semibold text-black/50 group-hover:text-blue-400 tracking-wider"
          >
            Program
          </h2>
          <p class="text-l font-semibold group-hover:text-blue-600">
            {{
              query.data.value.program === 'autodock_gpu'
                ? 'A Dock'
                : query.data.value.program === 'glide'
                  ? 'G Dock'
                  : 'Unknown Dock'
            }}
          </p>
        </div>
      </div>

      <div class="flex flex-row gap-1 border-b border-black/10 mt-2">
        <button
          type="button"
          class="px-4 py-2 text-sm font-semibold transition-all duration-200 rounded-t-md cursor-pointer"
          :class="[
            currentTab === 'parameters'
              ? 'bg-purple-800 text-white font-bold shadow-sm'
              : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700',
          ]"
          @click="currentTab = 'parameters'"
        >
          Parameters
        </button>
        <button
          type="button"
          class="px-4 py-2 text-sm font-semibold transition-all duration-200 rounded-t-md cursor-pointer"
          :class="[
            currentTab === 'result'
              ? 'bg-purple-800 text-white font-bold shadow-sm'
              : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700',
          ]"
          @click="currentTab = 'result'"
        >
          Result
        </button>
      </div>

      <div
        v-show="currentTab === 'result'"
        class="flex-1 flex flex-col"
      >
        <div class="h-[108px] flex flex-col">
          <h2 class="font-semibold">Proteins</h2>

          <AgGridVue
            class="flex-1 h-full"
            :theme="AgGridTheme"
            :getRowId="(event) => event.data.id"
            :columnDefs="[
              { field: 'name', headerName: 'Name', initialWidth: 100, flex: 1 },
            ]"
            :rowSelection="{
              mode: 'multiRow',
            }"
            :rowData="proteins"
            @first-data-rendered="
              (event: FirstDataRenderedEvent) => event.api.selectAll('all')
            "
            @selection-changed="
              (event: SelectionChangedEvent) => {
                selectedProteins = event.api.getSelectedRows()
              }
            "
          />
        </div>

        <div class="flex flex-col gap-1">
          <h2 class="font-semibold">Ligands</h2>
          <OverlayScrollbarsComponent
            :defer="true"
            :options="{
              scrollbars: { autoHide: 'never' },
            }"
            class="w-full bg-white rounded-sm border border-black/10"
          >
            <div class="flex flex-row gap-4 p-2 min-w-max">
              <div
                v-for="ligand in uniqueLigands"
                :key="ligand.smiles"
                class="flex flex-col items-center rounded-md border p-2 shadow-sm cursor-pointer transition-all duration-200 group relative"
                :class="[
                  selectedLigandNames.includes(ligand.name)
                    ? 'bg-blue-100 border-blue-400 ring-2 ring-blue-300 ring-offset-1 scale-105 z-1'
                    : 'bg-gray-50 border-black/5 hover:bg-blue-50',
                ]"
                @click="toggleLigandSelection(ligand.name)"
              >
                <div
                  class="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Copy SMILES"
                  @click.stop="copyToClipboard(ligand.smiles, 'SMILES')"
                >
                  <div
                    class="size-5 flex items-center justify-center bg-white/80 rounded border transition-colors shadow-sm hover:bg-white"
                    :class="[
                      selectedLigandNames.includes(ligand.name)
                        ? 'border-blue-300 text-blue-700'
                        : 'border-black/10 text-black/50 hover:text-blue-600',
                    ]"
                  >
                    <IconifyIcon
                      collection="codicon"
                      name="copy"
                      class="text-[12px]"
                    />
                  </div>
                </div>

                <div
                  class="text-xs font-bold mb-1 truncate w-[140px] text-center transition-colors"
                  :class="[
                    selectedLigandNames.includes(ligand.name)
                      ? 'text-blue-700'
                      : 'text-black/70 group-hover:text-blue-600',
                  ]"
                  :title="`Click to copy Name: ${ligand.name}`"
                  @click.stop="copyToClipboard(ligand.name, 'Ligand Name')"
                >
                  {{ ligand.name }}
                </div>
                <MoleculeStructure
                  :structure="ligand.smiles"
                  :width="140"
                  :height="100"
                  :className="
                    [
                      'bg-white rounded border transition-colors',
                      selectedLigandNames.includes(ligand.name)
                        ? 'border-blue-300'
                        : 'border-black/5 group-hover:border-blue-200',
                    ].join(' ')
                  "
                  :svgMode="true"
                />
              </div>
            </div>
          </OverlayScrollbarsComponent>
        </div>

        <div class="flex-1 flex flex-col">
          <h2 class="font-semibold">Poses</h2>

          <AgGridVue
            class="flex-1 h-full"
            :theme="AgGridTheme"
            @grid-ready="onPosesGridReady"
            :getRowId="(event) => event.data.id"
            :columnDefs="[
              { field: 'name', headerName: 'Name', initialWidth: 200 },
              {
                field: 'rank',
                headerName: 'Rank',
                initialWidth: 100,
                cellClass: 'text-right',
              },
              {
                field: 'docking_score',
                headerName: 'Docking Score',
                initialWidth: 140,
                cellClass: 'text-right',
                valueFormatter: (params) => {
                  const parsed = Number(params.value)
                  if (isNaN(parsed)) return params.value

                  return parsed.toFixed(2)
                },
              },
              {
                field: 'pose_score',
                headerName: 'Pose Score',
                initialWidth: 140,
                cellClass: 'text-right',
                valueFormatter: (params) => {
                  const parsed = Number(params.value)
                  if (isNaN(parsed)) return params.value

                  return parsed.toFixed(2)
                },
              },
              { field: 'cluster', headerName: 'Cluster', initialWidth: 100 },
            ]"
            :rowSelection="{
              mode: 'multiRow',
            }"
            :rowData="poses"
            @first-data-rendered="
              (event: FirstDataRenderedEvent) => {
                event.api.selectAll('all')
              }
            "
            @selection-changed="
              (event: SelectionChangedEvent) => {
                selectedPoses = event.api.getSelectedRows()
              }
            "
          />
        </div>
      </div>

      <div
        v-show="currentTab === 'parameters'"
        class="flex-1 flex flex-col"
      >
        <table
          class="request-table table-auto w-full border-collapse border select-text"
        >
          <colgroup>
            <col class="white w-1 text-nowrap" />
            <col class="white w-1 text-nowrap" />
            <col class="white w-1 text-nowrap" />
            <col />
          </colgroup>

          <tbody>
            <tr>
              <th colspan="3">Program</th>
              <td>
                {{
                  query.data.value.program === 'autodock_gpu'
                    ? 'A Dock'
                    : query.data.value.program === 'glide'
                      ? 'G Dock'
                      : query.data.value.program
                }}
              </td>
            </tr>
            <tr>
              <th rowspan="2">Input</th>
              <th colspan="2">Protein Chains</th>
              <td>
                {{ query.data.value.params.protein.chain_ids.join(', ') }}
              </td>
            </tr>
            <tr>
              <th colspan="2">Ligands</th>
              <td>
                <ul>
                  <li
                    v-for="ligand in query.data.value.params.ligands"
                    :key="ligand.smiles"
                    class="list-disc ml-5 break-all"
                  >
                    <span class="font-semibold">{{ ligand.name }}</span>
                    <!-- TODO -->
                    <div class="break-all text-wrap">
                      {{ ligand.smiles }}
                    </div>
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th rowspan="3">Parameter</th>
              <th rowspan="2">Docking Box</th>
              <th>Position</th>
              <td>
                <span class="flex flex-col gap-0.5">
                  <span>
                    <span>X: </span>
                    <span class="underline">
                      {{ query.data.value.params.gridbox.center_x }}
                    </span>
                  </span>
                  <span>
                    <span>Y: </span>
                    <span class="underline">
                      {{ query.data.value.params.gridbox.center_y }}
                    </span>
                  </span>
                  <span>
                    <span>Z: </span>
                    <span class="underline">
                      {{ query.data.value.params.gridbox.center_z }}
                    </span>
                  </span>
                </span>
              </td>
            </tr>
            <tr>
              <th>Size</th>
              <td>
                <span class="flex flex-col gap-0.5">
                  <span>
                    <span>W: </span>
                    <span class="underline">
                      {{ query.data.value.params.gridbox.size_x }}Å
                    </span>
                  </span>
                  <span>
                    <span>H: </span>
                    <span class="underline">
                      {{ query.data.value.params.gridbox.size_y }}Å
                    </span>
                  </span>
                  <span>
                    <span>D: </span>
                    <span class="underline">
                      {{ query.data.value.params.gridbox.size_z }}Å
                    </span>
                  </span>
                </span>
              </td>
            </tr>
            <tr>
              <th colspan="2">Pose</th>
              <td>{{ query.data.value.params.nrun }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <template #footer>
      <div
        class="float-right flex flex-row items-center gap-1 py-0.5 px-2 text-sm"
      >
        <button
          type="button"
          class="px-2 py-[1px] bg-blend-multiply hover:bg-black/10 rounded-xs text-black/80 hover:text-white cursor-pointer disabled:cursor-not-allowed disabled:bg-black/50"
          @click="props.dialog.close()"
        >
          Cancel
        </button>
        <button
          type="button"
          class="px-2 py-[1px] bg-gray-600 hover:bg-gray-900 rounded-xs text-white cursor-pointer disabled:cursor-not-allowed disabled:bg-black/30"
          :disabled="selectedProteins.length + selectedPoses.length === 0"
          @click="props.dialog.confirm()"
        >
          {{ currentTab === 'result' ? 'Load Result' : 'Load Parameters' }}
        </button>
      </div>
    </template>
  </Dialog>
</template>

<style scoped>
.request-table th,
.request-table td {
  border: 1px solid black;
  text-align: left;
  padding-inline: 0.5ch;
  text-wrap-mode: nowrap;
}

.request-table th {
  background-color: #a768ff;
  color: white;
}

.request-table td {
  font-family: 'Google Sans Code';
  background: white;
  padding-left: 4px;
  padding-block: 6px;
}
</style>
