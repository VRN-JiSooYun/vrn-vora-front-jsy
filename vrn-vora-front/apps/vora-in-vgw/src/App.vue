<script setup lang="ts">
import { onMounted } from 'vue'
// import { RouterView } from 'vue-router'
import { useEventListener, useFullscreen } from '@vueuse/core'

import {
  ButtonGroup,
  IconfifyIcon,
  IconButton,
  RootLayout,
  WelcomeEditor,
} from '@vrn-vora-front/components-base'
import { VMolstar } from '@vrn-vora-front/components-molstar'

import { useGlobalShortcut } from './shortcuts'
import { loadFile } from './logics/resource'
import { useLayoutStore } from './stores/layout'
import { DefaultCommander, EmptyCommander } from './commanders/DefaultCommander'
import { LoadMinkysPickCommander } from './commanders/LoadMinkysPickCommander'
import { LoadRCSBCommander } from './commanders/LoadRCSBCommander'
import { useEntriesStore } from './stores/entries'
import { useEditorAreaStore } from './stores/editorArea'

const { layout, setCommander } = useLayoutStore()
const { addFile } = useEntriesStore()
const editorAreaStore = useEditorAreaStore()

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

useGlobalShortcut(({ ctrl, shift, alt, code }) => {
  // **Shortcuts switcher MUST BE WRITTEN ORDERED by priority.**
  switch (true) {
    case ctrl && shift && code === 'KeyB':
      layout.activityBar.tool.visible = !layout.activityBar.tool.visible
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
</script>

<template>
  <!-- <RouterView /> -->
  <RootLayout
    v-model="layout"
    @open-command-center="setCommander(EmptyCommander)"
  >
    <template #activitybar-banner>
      <div class="ml-[5px] flex flex-row items-center gap-[5px]">
        <IconfifyIcon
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
          name="file-code"
          title="Load files"
          @click="loadFile().then((files) => files.forEach(addFile))"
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
          disabled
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
          category="codicon"
          name="device-camera"
          title="Take a screenshot"
          disabled
        />
        <IconButton
          preset="toolbar"
          category="codicon"
          name="export"
          title="Export selected"
          disabled
        />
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
          name="desktop-download"
          title="Download workspace"
          disabled
        />
      </ButtonGroup>
    </template>

    <!-- >>>>LEFT PANEL<<<< -->
    <template #leftpanel-menu> </template>
    <template #leftpanel-detail> </template>
    <!-- >>>>LEFT PANEL<<<< -->

    <!-- >>>>EDITOR AREA<<<< -->
    <template #editorarea>
      <WelcomeEditor v-if="editorAreaStore.noEditor" />
      <VMolstar
        v-else
        ref="vmol"
      />
    </template>
    <!-- >>>>EDITOR AREA<<<< -->

    <!-- >>>>BOTTOM PANEL<<<< -->
    <template #bottompanel> </template>
    <!-- >>>>BOTTOM PANEL<<<< -->

    <!-- >>>>RIGHT PANEL<<<< -->
    <template #rightpanel-detail> </template>
    <template #rightpanel-menu> </template>
    <!-- >>>>RIGHT PANEL<<<< -->

    <!-- >>>>STATUS BAR<<<< -->
    <template #statusbar> </template>
    <!-- >>>>STATUS BAR<<<< -->
  </RootLayout>
</template>

<style scoped>
vscode-button-group.toolbar-button-group {
  --vscode-button-background: rgba(0, 0, 0, 0.2);
  --vscode-button-border: unset;
  --vscode-button-foreground: white;
  --vscode-button-hoverBackground: rgba(0, 0, 0, 0.5);
  --vscode-button-secondaryBackground: unset;
  --vscode-button-secondaryForeground: unset;
  --vscode-button-secondaryHoverBackground: unset;
  --vscode-focusBorder: rgba(0, 0, 0, 0.5);
  --vscode-font-family: unset;
  --vscode-font-size: unset;
  --vscode-font-weight: unset;
}
</style>
