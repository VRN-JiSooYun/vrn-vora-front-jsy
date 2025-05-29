import type { Preview } from '@storybook/vue3'

import '../src/tailwind.css'
import '../node_modules/@vscode/codicons/dist/codicon.css'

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
