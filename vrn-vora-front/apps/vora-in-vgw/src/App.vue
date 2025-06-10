<script setup lang="ts">
import { onMounted } from 'vue'
// import { RouterView } from 'vue-router'
import type {
  VscodeContextMenu,
  VscContextMenuSelectEvent,
} from '@vscode-elements/elements/dist/vscode-context-menu/vscode-context-menu'
import { useEventListener } from '@vueuse/core'

import { RootLayout } from '@vrn-vora-front/components-base'
// import { HelloWorld as HelloWorldMolstar } from '@vrn-vora-front/components-molstar'

import { useGlobalShortcut } from './shortcuts'
import { loadFile, loadFromRCSB } from './logics/load'
import { useLayoutStateStore } from './stores/layoutState'
import { DefaultCommander } from './logics/commanders/DefaultCommander'
import { LoadMinkysPickCommander } from './logics/commanders/LoadMinkysPickCommander'

const { layoutState } = useLayoutStateStore()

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

function openDefaultCommander(startWith = '') {
  layoutState.activityBar.main.commandCenter.commander = {
    ...DefaultCommander,
    defaultValue: startWith,
  }
  layoutState.activityBar.main.commandCenter.open = true
}

useGlobalShortcut(({ ctrl, shift, alt, code }) => {
  // **Shortcuts switcher MUST BE WRITTEN ORDERED by priority.**
  switch (true) {
    case ctrl && shift && code === 'KeyB':
      layoutState.activityBar.tool.visible =
        !layoutState.activityBar.tool.visible
      break
    case ctrl && alt && code === 'KeyB':
      layoutState.rightPanel.open = !layoutState.rightPanel.open
      break
    case ctrl && code === 'KeyB':
      layoutState.leftPanel.open = !layoutState.leftPanel.open
      break

    case ctrl && code === 'KeyJ':
      layoutState.bottomPanel.open = !layoutState.bottomPanel.open
      break
    case ctrl && shift && code === 'KeyP':
    case code === 'F1':
      openDefaultCommander('>')
      break
    case ctrl && code === 'KeyP':
      openDefaultCommander()
      break

    default:
      break
  }
})
</script>

<template>
  <!-- <RouterView /> -->
  <RootLayout
    v-model="layoutState"
    @open-command-center="openDefaultCommander()"
  >
    <template #activitybar-banner>
      <div class="ml-[5px] flex flex-row items-center gap-[5px]">
        <vscode-icon name="coffee"> </vscode-icon>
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
      <vscode-button-group class="toolbar-button-group">
        <vscode-button
          icon="file-code"
          title="Load a file"
          @click="loadFile"
        ></vscode-button>
        <vscode-button
          icon="symbol-key"
          title="Load from RCSB"
          @click="loadFromRCSB"
        ></vscode-button>
        <vscode-button
          icon="bookmark"
          title="Load from Minky's Pick"
          @click="
            () => {
              layoutState.activityBar.main.commandCenter.commander =
                LoadMinkysPickCommander
              layoutState.activityBar.main.commandCenter.open = true
            }
          "
        ></vscode-button>
        <vscode-button
          icon="search"
          title="Load from PDB Summary"
          disabled
        ></vscode-button>
      </vscode-button-group>
      <vscode-button-group class="toolbar-button-group">
        <vscode-button
          icon="device-camera"
          title="Take a screenshot"
          disabled
        ></vscode-button>
        <vscode-button
          icon="export"
          title="Export selected"
          disabled
        ></vscode-button>
        <vscode-button
          icon="desktop-download"
          title="Download workspace"
          disabled
        ></vscode-button>
      </vscode-button-group>
    </template>

    <!-- >>>>LEFT PANEL<<<< -->
    <template #leftpanel-menu> </template>
    <template #leftpanel-detail> </template>
    <!-- >>>>LEFT PANEL<<<< -->

    <!-- >>>>EDITOR AREA<<<< -->
    <template #editorarea>
      <div class="menu-wrapper">
        <vscode-icon
          action-icon
          name="menu"
          style="color: black"
          title="Menu"
          @click="
            ($refs.contextMenu as VscodeContextMenu).show = !(
              $refs.contextMenu as VscodeContextMenu
            ).show
          "
        ></vscode-icon>
        <vscode-context-menu
          ref="contextMenu"
          :data="[
            {
              label: 'Command palette...',
              keybinding: 'Ctrl+Shift+A',
              value: 'menuitem1',
            },
            {
              separator: true,
            },
            {
              label: 'Settings',
              keybinding: 'Ctrl+Comma',
              value: 'menuitem2',
            },
            {
              label: 'Extensions',
              keybinding: 'Ctrl+Shift+X',
              value: 'menuitem3',
            },
          ]"
          @vsc-context-menu-select="
            (event: VscContextMenuSelectEvent) => {
              console.log('Selected:', event.detail.keybinding)
            }
          "
        ></vscode-context-menu>
      </div>

      <vscode-icon name="account"></vscode-icon>
      <vscode-icon
        name="account"
        size="32"
      ></vscode-icon>
      <vscode-icon
        name="account"
        size="48"
      ></vscode-icon>
      <vscode-icon
        name="account"
        size="64"
      ></vscode-icon>
      <vscode-badge variant="counter">42</vscode-badge>

      <input
        type="text"
        placeholder="Search..."
        class="search-input"
      />
      <div class="codicon codicon-add" />

      <!-- <HelloWorldMolstar msg="Vite + Vue" /> -->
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
.toolbar-button-group {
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
