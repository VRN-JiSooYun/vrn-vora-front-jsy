if (import.meta.env.DEV) {
  import('./tailwind.css')
}

export { type LayoutDetails, DefaultLayoutDetails } from './types/LayoutDetails'
export { default as RootLayout } from './components/RootLayout.vue'
