<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { computed, onMounted, useTemplateRef } from 'vue'
import { useDropZone, useEventListener, useFullscreen } from '@vueuse/core'

import {
  IconButton,
  RootLayout,
} from '@vrn-vora-front/components-base'
import { VoraMolstarComponent } from '@vrn-vora-front/components-molstar'

import { useGlobalShortcut } from './shortcuts'
import { useLayoutStore } from './layout/store'
import { DefaultCommander, EmptyCommander } from './commanders/DefaultCommander'
import StructurePanel from './panels/Structure/StructurePanel.vue'
import DockingPanel from './panels/Docking/DockingPanel.vue'
import FMOPanel from './panels/FMO/FMOPanel.vue'
import HelpPanel from './panels/HelpPanel.vue'
import SettingsPanel from './panels/SettingsPanel.vue'
import { useVoraMolstar } from './voramolstar/store'
import HighlightLabelContainer from './highlightlabel/Container.vue'
import NotificationArea from './notification/Area.vue'
import { useNotificationStore } from './notification/store'
import ContextMenuArea from './contextmenu/Area.vue'
import NetworkStatus from './status/NetworkStatus.vue'
import MemoryStatus from './status/MemoryStatus.vue'
import JobStatus from './status/JobStatus.vue'
import FpsStatus from './status/FpsStatus.vue'
import HistoryPanel from './panels/HistoryPanel.vue'
import DataTable from './panels/DataTable.vue'
import VersionStatus from './status/VersionStatus.vue'
import ScreenshotButtonGroup from './toolbar/ScreenshotButtonGroup.vue'
import ProteinNucleicReprButtonGroup from './toolbar/ProteinNucleicReprButtonGroup.vue'
import CameraButtonGroup from './toolbar/CameraButtonGroup.vue'
import SelectionButtonGroup from './toolbar/SelectionButtonGroup.vue'
import AtomReprButtonGroup from './toolbar/AtomReprButtonGroup.vue'
import SuperposeButtonGroup from './toolbar/SuperposeButtonGroup.vue'
import LoadDataButtonGroup from './toolbar/LoadDataButtonGroup.vue'
import InteractButtonGroup from './toolbar/InteractButtonGroup.vue'
import MeasurementButtonGroup from './toolbar/MeasurementButtonGroup.vue'
import InquiryButtonGroup from './toolbar/InquiryButtonGroup.vue'
import SessionHistoryButtonGroup from './toolbar/SessionHistoryButtonGroup.vue'
import ServiceStatus from './status/ServiceStatus.vue'
import SequencePanel from './panels/Sequence/SequencePanel.vue'
import LogoContextMenu from './metadata/LogoContextMenu.vue'
import LabelReprButtonGroup from './toolbar/LabelReprButtonGroup.vue'
import { loadFile } from './utils/functions/file'
import { dockingClient } from './clients/DockingClient'
import { isSmiles } from './composables/useFormValidation'
import ReadonlyMolstarOverlay from './overlay/ReadonlyMolstarOverlay.vue'
import { peekSessionFileMode } from './voramolstar/session-file'
import { useDialog } from './dialog/useDialog'
import DropVoraPasswordDialog from './toolbar/DropVoraPasswordDialog.vue'

const vm$ = useVoraMolstar()
const vmRef = useTemplateRef('voramolstar')
const vmContainer = computed(() => vmRef.value?.container)
const noti$ = useNotificationStore()
const dropVoraPasswordDialog = useDialog<string, string | null, null>()
const sessionHistoryButtonGroup = useTemplateRef('sessionHistoryButtonGroup')

async function handleDropVoraFile(file: File) {
  if (vm$.entries.length > 0 || vm$.sessionHistoryEntries.length > 0) {
    const confirmed = window.confirm(
      'Loading this session file will replace the current session. Save first if you want to keep your work.',
    )
    if (!confirmed) return
  }

  const mode = await peekSessionFileMode(file)

  let password: string | undefined

  if (mode === 'password') {
    const result = await dropVoraPasswordDialog.reveal(file.name)
    if (!result.isCanceled && result.data != null) {
      password = result.data
    } else {
      return
    }
  }

  const progressId = noti$.push({
    type: 'progress',
    service: 'session-file',
    title: 'Loading session file',
    detail: file.name,
    progress: Number.POSITIVE_INFINITY,
  })
  try {
    await vm$.importSessionFile(file, { password })
    noti$.push({
      type: 'success',
      service: 'session-file',
      title: 'Session file loaded',
      detail: file.name,
    })
  } catch (error) {
    noti$.push({
      type: 'error',
      service: 'session-file',
      title: 'Failed to load session file',
      detail: error instanceof Error ? error.message : 'Unknown error',
    })
  } finally {
    noti$.remove(progressId)
  }
}

const { files: dzFiles, isOverDropZone } = useDropZone(vmContainer, {
  async onDrop(files) {
    for (const file of files ?? []) {
      if (file.name.endsWith('.vora')) {
        await handleDropVoraFile(file)
      } else {
        await vm$.addDataFromFile(file)
      }
    }
    // CLEAR THE DROP ZONE AFTER DROP
    dzFiles.value = []
  },
})

const { layout, setCommander } = useLayoutStore()
const logoContextMenu = useTemplateRef('logoContextMenu')

useEventListener(vmContainer, 'paste', async (event: ClipboardEvent) => {
  const text = event.clipboardData?.getData('text')
  if (!text) return

  const trimmed = text.trim()

  // 2. SMILSE Validation Check (Local)
  if (isSmiles(trimmed) !== null) {
    return
  }

  const loadingId = noti$.push({
    type: 'progress',
    service: 'docking',
    title: 'Generating 3D Conformer',
    detail: trimmed,
    progress: Number.POSITIVE_INFINITY,
  })

  // 3. Call Docking Server API
  try {
    const res = await dockingClient.generate3DConformer(trimmed)
    const file = new File([res.conformer], 'Conformer.sdf', {
      type: 'chemical/x-mdl-sdfile',
    })

    await vm$.addDataFromFile(file)

    noti$.push({
      type: 'success',
      service: 'docking',
      title: '3D Conformer Loaded',
      detail: `Energy: ${res.energy.toFixed(2)}`,
    })
  } catch {
    noti$.push({
      type: 'error',
      service: 'docking',
      title: 'Failed to generate conformer',
      detail: 'API Error or Invalid SMILES',
    })
  } finally {
    noti$.remove(loadingId)
  }
})

if (import.meta.env.PROD) {
  onMounted(function set_double_checking_on_leaving_window() {
    // This is to prevent accidental loss of unsaved changes when the user tries to leave the page.
    // Like vscode.dev, music.youtube.com.
    //
    // [MDN > Window: beforeunload event](https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeunload_event)
    // Note: This event is not supported in all browsers, and the behavior may vary.

    // ONLY for production environment.
    // In development, we don't want to show this dialog as it can be annoying.

    useEventListener(window, 'beforeunload', function (event) {
      /**
       * But note that the message shown to the user is not guaranteed to be the same as the one you set.
       */
      const message = 'Changes you made may not be saved.'

      // Trigger dialog (Case 1: preventDefault()) - Standard way, But not working.
      event.preventDefault()
      // Trigger dialog (Case 2: Setting returnValue) - Depracated, But still works in most browsers.
      event.returnValue = message
      // Trigger dialog (Case 3: Returning a string) - Deprecated, But still works in most browsers.
      return message
    })
  })
}

useEventListener(window, 'contextmenu', (event) => {
  // Prevent right-click context menu in the whole app.
  event.preventDefault()
})

useEventListener(window, 'keydown', (event: KeyboardEvent) => {
  if (!vm$.includeBusy) return

  event.preventDefault()
  event.stopPropagation()
  event.stopImmediatePropagation()
}, { capture: true })

useGlobalShortcut(({ ctrl, shift, alt, code }) => {
  // **Shortcuts switcher MUST BE WRITTEN ORDERED by priority.**
  switch (true) {
    case ctrl && shift && code === 'KeyB':
      layout.activityBar.favorite.visible = !layout.activityBar.favorite.visible
      break
    case ctrl && shift && code === 'KeyZ':
      if (isEditableTarget(document.activeElement)) break
      void vm$.redoSessionHistory()
      break
    case ctrl && code === 'KeyY':
      if (isEditableTarget(document.activeElement)) break
      void vm$.redoSessionHistory()
      break
    case ctrl && code === 'KeyZ':
      if (isEditableTarget(document.activeElement)) break
      void vm$.undoSessionHistory()
      break
    case ctrl && code === 'KeyS':
      if (sessionHistoryButtonGroup.value?.canSave) {
        sessionHistoryButtonGroup.value.openSave()
      }
      break
    case ctrl && alt && code === 'KeyB':
      layout.rightPanel.open = !layout.rightPanel.open
      break
    case ctrl && code === 'KeyB':
      layout.leftPanel.open = !layout.leftPanel.open
      break

    case ctrl && code === 'KeyO':
      loadFile().then(async (files) => {
        for (const file of files) {
          await vm$.addDataFromFile(file)
        }
      })
      break

    case ctrl && code === 'KeyJ':
      layout.bottomPanel.open = !layout.bottomPanel.open
      break
    case ctrl && shift && code === 'KeyP':
    case code === 'F1':
      setCommander(DefaultCommander)
      break
    case ctrl && code === 'KeyP':
      setCommander(EmptyCommander)
      break
    case code === 'F11':
      useFullscreen().toggle()
      break

    default:
      break
  }
})

function isEditableTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  return (
    target.tagName === 'INPUT' ||
    target.tagName === 'TEXTAREA' ||
    target.isContentEditable
  )
}

useEventListener(window, 'keydown', (event: KeyboardEvent) => {
  if (event.code !== 'Delete') return
  if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return
  if (isEditableTarget(event.target)) return
  if (vm$.vm == null) return

  event.preventDefault()
  event.stopPropagation()
  void vm$.deleteSelectedTargets('auto')
}, { capture: true })

// Interfaces to load files from PDB Summary and Structure vgw window
onMounted(() => {
  // @ts-expect-error add function to window for global access
  // Urls are private URLs from vgw
  window.fileDownloadByUrl = async (urls: string[]) => {
    for (const url of Array.from(new Set(urls))) {
      await vm$.addDataFromUrl(url).catch((error) => {
        useNotificationStore().push({
          type: 'error',
          service: 'voramolstar',
          title: `Error loading file from URL requested by other window`,
          detail: `url - ${url}`,
        })
      })
    }
  }

  // @ts-expect-error add function to window for global access
  // Urls are PDB IDs can be loaded from RCSB
  window.fileDownloadByPdbID = async (ids: string[]) => {
    for (const id of Array.from(new Set(ids))) {
      await vm$.addDataFromRCSB(id).catch((error) => {
        console.error(
          'Error loading file from RCSB requested by other window: ',
          `id - ${id}`,
          error,
        )
      })
    }
  }
})

function openPanelMenu(position: 'left' | 'right', menu: string) {
  const panel = position === 'left' ? layout.leftPanel : layout.rightPanel

  const { open, active } = panel

  if (open && active === menu) {
    // If the panel is already open and active, close it.
    panel.open = false
    panel.active = null
    return
  } else {
    // If the panel is not open or not active, open it and set it as active.
    panel.open = true
    panel.active = menu
  }
}

</script>

<template>
  <RootLayout
    v-model="layout"
    @open-command-center="setCommander(EmptyCommander)"
    @contextmenu-logo="logoContextMenu?.open($event)"
  >
    <template #activitybar-banner>
      <!-- EMPTY -->
    </template>

    <template
      v-if="vm$.vm"
      #activitybar-toolbar
    >
      <LoadDataButtonGroup />

      <ScreenshotButtonGroup />

      <InteractButtonGroup />

      <SelectionButtonGroup />

      <LabelReprButtonGroup />

      <AtomReprButtonGroup />

      <ProteinNucleicReprButtonGroup />

      <SuperposeButtonGroup />

      <CameraButtonGroup />

      <MeasurementButtonGroup />

      <SessionHistoryButtonGroup ref="sessionHistoryButtonGroup" />

      <div class="ml-auto">
        <InquiryButtonGroup />
      </div>
    </template>

    <template #activitybar-favorite>
      <!-- EMPTY -->
    </template>

    <!-- >>>>LEFT PANEL<<<< -->
    <!-- <template #leftpanel-menu-top>
      <IconButton
        preset="panel"
        :class="{
          'text-white!':
            layout.leftPanel.open && layout.leftPanel.active === 'navigator',
        }"
        category="codicon"
        name="symbol-class"
        title="Navigator"
        @click="openPanelMenu('left', 'navigator')"
      />
      <IconButton
        preset="panel"
        :class="{
          'text-white!':
            layout.leftPanel.open && layout.leftPanel.active === 'statetree',
        }"
        category="codicon"
        name="bracket-dot"
        title="State Tree"
        @click="openPanelMenu('left', 'statetree')"
      />
    </template> -->

    <template
      v-if="vm$.vm"
      #leftpanel-detail
    >
      <!-- Restore when Multimodel structure is ready -->
      <StructurePanel />
    </template>
    <!-- >>>>LEFT PANEL<<<< -->

    <!-- >>>>SEQUENCE AREA<<<< -->
    <template #toppanel>
      <SequencePanel v-if="vm$.vm" />
    </template>
    <!-- >>>>SEQUENCE AREA<<<< -->

    <!-- >>>>EDITOR AREA<<<< -->
    <template #editorarea>
      <!-- <WelcomeEditor v-if="true" /> -->
      <VoraMolstarComponent
        ref="voramolstar"
        @init="(event) => vm$.setVM(event)"
      />

      <HighlightLabelContainer
        v-if="vm$.vm"
        :vm="vm$.vm"
      />

      <div
        v-if="isOverDropZone"
        class="absolute z-190 top-0 left-0 w-full h-full border-2 border-dashed border-gray-300 bg-gray-800/80 content-center text-center text-white text-2xl pointer-events-none"
      >
        <h1 class="text-4xl mb-4">Drop files here</h1>
        <p>
          <code class="text-green-400">.pdb</code>,
          <code class="text-green-400">.cif</code>,
          <code class="text-green-400">.sdf</code>,
          <code class="text-yellow-400">.vora</code>
          files are supported.
        </p>
      </div>
    </template>
    <!-- >>>>EDITOR AREA<<<< -->

    <!-- >>>>BOTTOM PANEL<<<< -->
    <template #bottompanel-menu>
      <div
        class="flex flex-row items-start gap-2 text-sm uppercase text-black/60"
      >
        <button
          type="button"
          class="cursor-pointer"
          :class="{
            // for active state
            'font-semibold text-[#000000] hover:text-[#393939] underline underline-offset-5': true,
          }"
        >
          Data Table
        </button>
        <!-- <button
          type="button"
          class="text-white/60 hover:text-white/80 cursor-pointer"
        >
          LOGS
        </button> -->
      </div>
    </template>
    <template #bottompanel-detail-buttons>
      <!--  -->
      <!--  -->
    </template>

    <template #bottompanel-detail>
      <KeepAlive v-if="vm$.vm">
        <component
          :is="layout.bottomPanel.active === 'datatable' ? DataTable : null"
          class=""
        />
      </KeepAlive>
    </template>
    <!-- >>>>BOTTOM PANEL<<<< -->

    <!-- >>>>RIGHT PANEL<<<< -->
    <template #rightpanel-detail>
      <KeepAlive v-if="vm$.vm">
        <component
          :is="
            (() => {
              switch (layout.rightPanel.active) {
                case 'docking':
                  return DockingPanel
                // case 'fmo':
                //   return FMOPanel
                case 'help':
                  return HelpPanel
                case 'history':
                  return HistoryPanel
                case 'settings':
                  return SettingsPanel
                default:
                  return null
              }
            })()
          "
          class=""
        />
      </KeepAlive>
    </template>
    <template #rightpanel-menu-top>
      <IconButton
        preset="panel"
        :class="{
          'text-white!':
            layout.rightPanel.open && layout.rightPanel.active === 'docking',
        }"
        category="mdi"
        name="vector-link"
        title="Docking"
        @click="openPanelMenu('right', 'docking')"
      />
      <!-- <IconButton
        preset="panel"
        :class="{
          'text-white!':
            layout.rightPanel.open && layout.rightPanel.active === 'fmo',
        }"
        category="mdi"
        name="atom"
        title="FMO"
        class="scale-[1.2]"
        @click="openPanelMenu('right', 'fmo')"
      /> -->
    </template>
    <template #rightpanel-menu-bottom>
      <IconButton
        preset="panel"
        :class="{
          'text-white!':
            layout.rightPanel.open && layout.rightPanel.active === 'history',
        }"
        category="codicon"
        name="history"
        title="History"
        @click="openPanelMenu('right', 'history')"
      />
      <IconButton
        preset="panel"
        :class="{
          'text-white!':
            layout.rightPanel.open && layout.rightPanel.active === 'help',
        }"
        category="mdi"
        name="help"
        title="Help"
        @click="openPanelMenu('right', 'help')"
      />

      <IconButton
        preset="panel"
        :class="{
          'text-white!':
            layout.rightPanel.open && layout.rightPanel.active === 'settings',
        }"
        category="codicon"
        name="settings-gear"
        title="Settings"
        @click="openPanelMenu('right', 'settings')"
      />
    </template>
    <!-- >>>>RIGHT PANEL<<<< -->

    <!-- >>>>STATUS BAR<<<< -->
    <template #statusbar-left>
      <VersionStatus />
      <NetworkStatus />
      <FpsStatus />
      <MemoryStatus />
    </template>
    <template #statusbar-right>
      <ServiceStatus />
      <JobStatus />
    </template>
    <!-- >>>>STATUS BAR<<<< -->
  </RootLayout>

  <LogoContextMenu ref="logoContextMenu" />

  <DropVoraPasswordDialog :dialog="dropVoraPasswordDialog" />

  <ReadonlyMolstarOverlay
    :open="!!vm$.readonlyOverlay"
    :pdb-id="vm$.readonlyOverlay?.pdbId ?? ''"
    :chain-count="vm$.readonlyOverlay?.chainCount ?? 0"
    @close="vm$.closeReadonlyOverlay()"
  />

  <div
    v-if="vm$.includeBusy"
    class="fixed inset-0 z-[2600] flex items-center justify-center bg-black/35"
  >
    <div class="flex flex-col items-center gap-2 text-white">
      <div class="size-10 border-4 border-white/30 border-t-white rounded-full animate-spin" />
      <span class="text-[12px]">Loading...</span>
    </div>
  </div>

  <ContextMenuArea class="z-2200" />
  <NotificationArea class="z-2300" />
</template>
