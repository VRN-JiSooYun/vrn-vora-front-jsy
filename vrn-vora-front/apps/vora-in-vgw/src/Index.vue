<script setup lang="ts">
import { computed, onMounted, useTemplateRef } from 'vue'
import { useDropZone, useEventListener, useFullscreen } from '@vueuse/core'

import {
  ButtonGroup,
  IconifyIcon,
  IconButton,
  RootLayout,
} from '@vrn-vora-front/components-base'
import { VoraMolstarComponent } from '@vrn-vora-front/components-molstar'

import { useGlobalShortcut } from './shortcuts'
import { loadFile, loadFromMinkysPick, loadFromRCSB } from './logics/resource'
import { useLayoutStore } from './stores/layout'
import { DefaultCommander, EmptyCommander } from './commanders/DefaultCommander'
import { LoadMinkysPickCommander } from './commanders/LoadMinkysPickCommander'
import { LoadRCSBCommander } from './commanders/LoadRCSBCommander'
import NavigatorPanel from './panels/Structure/StructurePanel.vue'
import DockingPanel from './panels/Docking/DockingPanel.vue'
import HelpPanel from './panels/HelpPanel.vue'
import RequestFeaturePanel from './panels/RequestFeaturePanel.vue'
import DisplaySettingsPanel from './panels/DisplaySettingsPanel.vue'
import SettingsPanel from './panels/SettingsPanel.vue'
import { useVoraMolstar } from './stores/VoraMolstar'
import HighlightLabel from './overlays/HighlightLabel.vue'
import DockingJobDetail from './panels/Docking/DockingJobDetail.vue'
import NotificationArea from './overlays/NotificationArea.vue'
import { useNotificationStore } from './stores/notification'
import DialogArea from './overlays/DialogArea.vue'
import ContextMenuArea from './overlays/ContextMenuArea.vue'

const vm$ = useVoraMolstar()
const vmRef = useTemplateRef('voramolstar')
const vmContainer = computed(() => vmRef.value?.container)
const { files: dzFiles, isOverDropZone } = useDropZone(vmContainer, {
  async onDrop(files, event) {
    for (const file of files ?? []) {
      await vm$.addData(file)
    }
    // CLEAR THE DROP ZONE AFTER DROP
    dzFiles.value = []
  },
})

const { layout, setCommander } = useLayoutStore()
const noti$ = useNotificationStore()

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

onMounted(() => noti$.checkAndRequestNotificationPermission())

useEventListener(window, 'contextmenu', (event) => {
  // Prevent right-click context menu in the whole app.
  // This is to prevent accidental opening of the context menu.
  // Note: This will not prevent the context menu in the editor area.
  event.preventDefault()
})

let offlineNotiId: string | null = null
useEventListener(window, 'online', () => {
  if (offlineNotiId) {
    noti$.remove(offlineNotiId)
    offlineNotiId = null
  }

  noti$.push({
    type: 'success',
    service: 'network',
    title: 'You are back online',
    detail: 'Internet connection is restored.',
    duration: 3000,
  })
})
useEventListener(window, 'offline', () => {
  if (offlineNotiId) {
    noti$.remove(offlineNotiId)
    offlineNotiId = null
  }

  offlineNotiId = noti$.push({
    type: 'error',
    service: 'network',
    title: 'You are offline',
    detail: 'Internet connection is lost.',
    duration: 10000,
  })
})

useGlobalShortcut(({ ctrl, shift, alt, code }) => {
  // **Shortcuts switcher MUST BE WRITTEN ORDERED by priority.**
  switch (true) {
    case ctrl && shift && code === 'KeyB':
      layout.activityBar.favorite.visible = !layout.activityBar.favorite.visible
      break
    case ctrl && alt && code === 'KeyB':
      layout.rightPanel.open = !layout.rightPanel.open
      break
    case ctrl && code === 'KeyB':
      layout.leftPanel.open = !layout.leftPanel.open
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

// Interfaces to load files from PDB Summary and Structure vgw window
onMounted(() => {
  // @ts-expect-error add function to window for global access
  // Urls are private URLs from vgw
  window.fileDownloadByUrl = async (urls: string[]) => {
    for (const url of Array.from(new Set(urls))) {
      await vm$.addData(url).catch((error) => {
        console.error(
          'Error loading file from URL requested by other window: ',
          `url - ${url}`,
          error,
        )
      })
    }
  }

  // @ts-expect-error add function to window for global access
  // Urls are PDB IDs can be loaded from RCSB
  window.fileDownloadByPdbID = async (ids: string[]) => {
    for (const id of Array.from(new Set(ids))) {
      const url = loadFromRCSB(id)
      await vm$.addData(url, ['rcsb', id.toUpperCase()]).catch((error) => {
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

function loadFileFromToolbar() {
  loadFile().then(async (files) => {
    for (const file of files) {
      await vm$.addData(file)
    }
  })
}

function openPDBSummary() {
  window.open(
    'https://voronoi.app/structure/pdb-summary?wasm=1&popup=1',
    '_blank',
    'width=1400,height=750',
  )
}
</script>

<template>
  <RootLayout
    v-model="layout"
    @open-command-center="setCommander(EmptyCommander)"
  >
    <template #activitybar-banner>
      <div class="ml-[5px] flex flex-row items-center gap-[5px]">
        <IconifyIcon
          collection="codicon"
          name="coffee"
        />
        <span>
          Announcement - VORA is undergoing a major update to incorporate
          <a
            class="text-blue-400 hover:underline"
            target="_blank"
            href="https://molstar.org/"
            title="Mol* Official Website"
            >Mol*</a
          >
          integration.
        </span>
      </div>
    </template>

    <template #activitybar-toolbar>
      <ButtonGroup>
        <IconButton
          preset="toolbar"
          category="codicon"
          name="go-to-file"
          title="Open Session"
          disabled
        />
        <IconButton
          preset="toolbar"
          category="codicon"
          name="file-code"
          title="Load files"
          @click="loadFileFromToolbar"
        />
        <IconButton
          preset="toolbar"
          category="codicon"
          name="symbol-key"
          title="Load from RCSB"
          @click="setCommander(LoadRCSBCommander)"
        />
        <IconButton
          preset="toolbar"
          category="codicon"
          name="bookmark"
          title="Load from Minky's Pick"
          @click="setCommander(LoadMinkysPickCommander)"
        />
        <IconButton
          preset="toolbar"
          category="codicon"
          name="star-full"
          title="Load from Voronoi Internal"
          disabled
        />
        <IconButton
          preset="toolbar"
          category="codicon"
          name="search"
          title="Load from PDB Summary"
          @click="openPDBSummary"
        />
      </ButtonGroup>

      <ButtonGroup>
        <IconButton
          preset="toolbar"
          category="mdi"
          name="camera-focus"
          title="Fit all entries to view"
          disabled
        />
        <IconButton
          preset="toolbar"
          category="mdi"
          name="image-filter-center-focus-strong"
          title="Fit to Selected Entry"
          disabled
        />
        <IconButton
          preset="toolbar"
          category="mdi"
          name="image-filter-center-focus-weak"
          title="Fit to Selected Entity"
          disabled
        />
        <IconButton
          preset="toolbar"
          category="mdi"
          name="camera-lock"
          title="Lock All Cameras"
          disabled
          data-todo="Need to be toggle button?"
        />
      </ButtonGroup>

      <ButtonGroup>
        <IconButton
          preset="toolbar"
          category="mdi"
          name="google-circles-extended"
          title="View interaction"
          disabled
        />
        <IconButton
          preset="toolbar"
          category="mdi"
          name="eraser-variant"
          title="Clear interaction"
          disabled
        />
      </ButtonGroup>

      <ButtonGroup>
        <IconButton
          preset="toolbar"
          category="mdi"
          name="map-marker-distance"
          title="Measure distance between 2 entities"
          disabled
        />
        <IconButton
          preset="toolbar"
          category="mdi"
          name="angle-acute"
          title="Measure angle between 3 entities"
          disabled
        />
        <IconButton
          preset="toolbar"
          category="mdi"
          name="triangle-wave"
          title="Measure dihedral angle between entities"
          disabled
        />
      </ButtonGroup>

      <ButtonGroup>
        <IconButton
          preset="toolbar"
          category="codicon"
          name="device-camera"
          title="Take a screenshot"
          disabled
        />
        <IconButton
          preset="toolbar"
          category="codicon"
          name="symbol-method-arrow"
          title="Export selected"
          disabled
        />

        <IconButton
          preset="toolbar"
          category="codicon"
          name="desktop-download"
          title="Download workspace"
          disabled
        />
      </ButtonGroup>
    </template>

    <template #activitybar-favorite>
      <div class="inline-flex flex-row gap-[4px]">
        <template
          v-for="recent of vm$.recents"
          :key="recent.join('.')"
        >
          <button
            v-if="recent[0] === 'minkyspick'"
            class="text-[13px] px-[8px] py-[1px] cursor-pointer text-white bg-black/20 hover:bg-black/35 hover:active:bg-black/50 hover:active:font-bold"
            type="button"
            :title="`Minky's Pick | ${recent[1].toLocaleUpperCase()} - ${recent[2]}`"
            @click="
              vm$.addData(loadFromMinkysPick(recent[1], recent[2]), recent)
            "
          >
            {{ `${recent[1].toLocaleUpperCase()} - ${recent[2].slice(0, 4)}` }}
          </button>
          <button
            v-else-if="recent[0] === 'rcsb'"
            class="text-[13px] px-[8px] py-[1px] cursor-pointer text-white bg-black/20 hover:bg-black/35 hover:active:bg-black/50 hover:active:font-bold"
            type="button"
            :title="`RCSB | ${recent[1]}`"
            @click="vm$.addData(loadFromRCSB(recent[1]), recent)"
          >
            {{ recent[1] }}
          </button>
        </template>
        <template v-if="vm$.recents.length === 0">
          <span class="text-[13px] text-white">No recent files</span>
        </template>
      </div>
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
      <NavigatorPanel />
    </template>
    <!-- >>>>LEFT PANEL<<<< -->

    <!-- >>>>EDITOR AREA<<<< -->
    <template #editorarea>
      <!-- <WelcomeEditor v-if="true" /> -->
      <VoraMolstarComponent
        ref="voramolstar"
        @init="(event) => vm$.setVM(event)"
      />

      <HighlightLabel
        v-if="vm$.vm"
        :vm="vm$.vm"
      />

      <div
        v-if="isOverDropZone"
        class="absolute z-[190] top-0 left-0 w-full h-full border-2 border-dashed border-gray-300 bg-gray-800/80 content-center text-center text-white text-2xl pointer-events-none"
      >
        <h1 class="text-4xl mb-4">Drop files here</h1>
        <p>
          <code class="text-green-400">.pdb</code>,
          <code class="text-green-400">.cif</code>,
          <code class="text-green-400">.sdf</code>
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
          v-if="layout.bottomPanel.active === 'dockingjob'"
          type="button"
          class="text-white/60 hover:text-white/80 cursor-pointer"
          :class="{
            'font-semibold text-white/90 underline underline-offset-5': true,
          }"
        >
          DOCKING JOB
        </button>
        <button
          type="button"
          class="text-white/60 hover:text-white/80 cursor-pointer"
        >
          LOGS
        </button>
      </div>
    </template>
    <template #bottompanel-detail-buttons>
      <!--  -->
      <!--  -->
    </template>

    <template #bottompanel-detail>
      <KeepAlive v-if="vm$.vm">
        <component
          :is="
            layout.bottomPanel.active === 'dockingjob' ? DockingJobDetail : null
          "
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
            layout.rightPanel.active === 'docking'
              ? DockingPanel
              : layout.rightPanel.active === 'help'
                ? HelpPanel
                : layout.rightPanel.active === 'requestfeature'
                  ? RequestFeaturePanel
                  : layout.rightPanel.active === 'displaysettings'
                    ? DisplaySettingsPanel
                    : layout.rightPanel.active === 'settings'
                      ? SettingsPanel
                      : null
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
    </template>
    <template #rightpanel-menu-bottom>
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
            layout.rightPanel.open &&
            layout.rightPanel.active === 'requestfeature',
        }"
        category="mdi"
        name="vote"
        title="Request Feature"
        @click="openPanelMenu('right', 'requestfeature')"
      />
      <IconButton
        preset="panel"
        :class="{
          'text-white!':
            layout.rightPanel.open &&
            layout.rightPanel.active === 'displaysettings',
        }"
        category="mdi"
        name="eye-settings"
        title="Display Settings"
        @click="openPanelMenu('right', 'displaysettings')"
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
    <template #statusbar> </template>
    <!-- >>>>STATUS BAR<<<< -->
  </RootLayout>

  <DialogArea class="z-[2100]" />
  <ContextMenuArea class="z-[2200]" />
  <NotificationArea class="z-[2300]" />
</template>
