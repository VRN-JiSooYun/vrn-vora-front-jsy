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
    proxy: {
      '^/media/VDE/minky/.*': {
        target: 'https://voronoi.app',
        changeOrigin: true,
        // rewrite: (path) => path.replace(/^\/media\/VDE\/minky/, '/media/VDE/minky'),
      },
    },
  },
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag.startsWith('vscode-'),
        },
      },
    }),
    ,
    tailwindcss(),
    vueDevtools(),
    TurboConsole(),
  ],
  build: {
    outDir: path.resolve(__dirname + '../../../static/vde'),
    emptyOutDir: true,

    // // Maximizing the size of assets that will be inlined as base64 strings
    // // (Keep index.js, index.css 2 files ONLY)
    // //
    // // [Vite | build.assetsInlineLimit](https://vite.dev/config/build-options.html#build-assetsinlinelimit)
    // //
    // // unit = bytes
    // // 1024 = 1 KB
    // // 1024 * 1024 = 1 MB
    // assetsInlineLimit: 1024 * 1024 * 300, // 300 MB

    rollupOptions: {
      output: {
        // manualChunks: undefined,
        entryFileNames: 'index.js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name].[ext]',
      },
    },
  },
})
