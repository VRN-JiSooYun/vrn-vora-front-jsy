import type { Preview } from '@storybook/vue3-vite'

import '../src/styles/index.css'

import '@vscode-elements/elements/dist/bundled.js'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview
