import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import vueDevtools from 'vite-plugin-vue-devtools'
import TurboConsole from 'unplugin-turbo-console/vite'

import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url)) + '/'

// https://vite.dev/config/
export default defineConfig({
  base: '/vde',
  server: {
    port: 20000,
    host: '0.0.0.0',
  },
  plugins: [vue(), tailwindcss(), vueDevtools(), TurboConsole()],
  build: {
    outDir: path.resolve(__dirname + '../../../static/vde'),
    emptyOutDir: true,

    rollupOptions: {
      output: {
        entryFileNames: 'index.js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name].[ext]',
      },
    },
  },
})
