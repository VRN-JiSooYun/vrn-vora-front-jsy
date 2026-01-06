import type { Preview } from '@storybook/vue3-vite'

// Import global styles (like Tailwind CSS and fonts)
import '../src/styles/index.css'
import 'overlayscrollbars/overlayscrollbars.css'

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
