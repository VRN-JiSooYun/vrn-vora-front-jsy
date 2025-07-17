import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VineVitePlugin } from 'vue-vine/vite'
import tailwindcss from '@tailwindcss/vite'
import vueDevtools from 'vite-plugin-vue-devtools'
import TurboConsole from 'unplugin-turbo-console/vite'
import basicSsl from '@vitejs/plugin-basic-ssl'

import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url)) + '/'

// https://vite.dev/config/
export default defineConfig({
  base: '/vora',
  server: {
    port: 20000,
    host: '0.0.0.0',
    proxy: {
      // for PDB Summary Files
      '^/media/raw_datas/structure/.*': {
        target: 'https://voronoi.app',
        changeOrigin: true,
      },
      // for Minky's Pick Files
      '^/media/VDE/minky/.*': {
        target: 'https://voronoi.app',
        changeOrigin: true,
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
    VineVitePlugin(),
    tailwindcss(),
    vueDevtools(),
    TurboConsole(),
    {
      ...basicSsl({
        name: 'VORA Development Environment',
        domains: [
          // REAL APP
          'voronoi.app',
          // LOCALHOST
          'localhost',
          '*.localhost',
          // AI COMMON SERVER
          '172.16.1.99',
          '169.254.3.1',
          // KIMJUHO COMPUTER
          '172.16.1.84',
          '192.168.1.80',
        ],
      }),
      apply(_, env) {
        // Conditional Application / Using Plugins
        // https://vite.dev/guide/using-plugins.html#conditional-application
        return env.isPreview === true
      },
    },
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
