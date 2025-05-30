if (import.meta.env.DEV) {
  // [Tailwind CSS](https://tailwindcss.com)
  // Use as a peerDependency
  import('./tailwind.css')
}

export { type LayoutDetails, DefaultLayoutDetails } from './types/LayoutDetails'
export { default as RootLayout } from './components/RootLayout.vue'
