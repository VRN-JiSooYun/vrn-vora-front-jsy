export { type Layout, DefaultLayout } from './types/layout'
export { type EditorArea } from './types/editor'

export { default as RootLayout } from './components/RootLayout.vue'
export { default as WelcomeEditor } from './components/Editor/WelcomeEditor.vue'

export { default as IconifyIcon } from './components/IconifyIcon.vue'
export { default as IconButton } from './components/Button/IconButton.vue'
export { default as ButtonGroup } from './components/Button/ButtonGroup.vue'

export { default as PanelBase } from './components/Panel/PanelBase.vue'
export { default as PanelSection } from './components/Panel/PanelSection.vue'

import { default as WBase } from './components/Panel/WBase.vue'
import { default as WSection } from './components/Panel/WSection.vue'
export const Panel = {
  WBase,
  WSection,
}

export type {
  ICommander,
  ICommanderOption,
} from './components/ActivityBar/Commander'
