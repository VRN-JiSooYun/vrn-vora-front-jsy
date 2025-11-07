export { type Layout, DefaultLayout } from './types/layout'

export { default as RootLayout } from './components/RootLayout.vue'
export { default as WelcomeEditor } from './components/Editor/WelcomeEditor.vue'

export { default as CustomIcon } from './components/CustomIcon.vue'
export { default as IconifyIcon } from './components/IconifyIcon.vue'
export { default as IconButton } from './components/Button/IconButton.vue'
export { default as ButtonGroup } from './components/Button/ButtonGroup.vue'

export { default as PanelBase } from './components/Panel/PanelBase.vue'
export { default as PanelSection } from './components/Panel/PanelSection.vue'

export { default as ColorPicker } from './components/Input/ColorPicker.vue'

export { default as ChemdrawLogo } from './assets/ChemdrawLogo.vue'

export type {
  ICommander,
  ICommanderOption,
} from './components/ActivityBar/Commander'
