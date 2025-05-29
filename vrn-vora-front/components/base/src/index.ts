if (import.meta.env.DEV) {
  // [Tailwind CSS](https://tailwindcss.com)
  // Use as a peerDependency
  import('./tailwind.css')

  // [@vscode/codicons](https://github.com/microsoft/vscode-codicons)
  // [Codicon Search](https://microsoft.github.io/vscode-codicons/dist/codicon.html)
  // Use as a peerDependency
  import('../node_modules/@vscode/codicons/dist/codicon.css')
}

export { type LayoutDetails, DefaultLayoutDetails } from './types/LayoutDetails'
export { default as RootLayout } from './components/RootLayout.vue'
