import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import vueDevtools from 'vite-plugin-vue-devtools'
import TurboConsole from 'unplugin-turbo-console/vite'
import basicSsl from '@vitejs/plugin-basic-ssl'

import path from 'node:path'
import { fileURLToPath } from 'node:url'

import pkg from './package.json' with { type: 'json' }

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
      // for vgw_vora django APIs (dev)
      '^/vora/api/.*': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
      // for ChemDrawJS v20 (dev + preview)
      '^/(?:vora/)?static/chemdrawweb/.*': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        rewrite: (path) => path.replace('/vora', ''),
      },
    },
  },
  // [Preview Options](https://vite.dev/config/preview-options.html)
  // Below is default values
  // preview: {
  //   port: 4173,
  //   host: server.host,
  //   proxy: server.proxy,
  // },
  plugins: [
    vue(),
    tailwindcss(),
    // CAUTION vueDevtools (v8.0.0) conflicts with storybook (v9.1.2)
    // https://github.com/vuejs/devtools/issues/703#issuecomment-3183386820
    // vueDevtools(),
    TurboConsole(),
    {
      ...basicSsl({
        name: 'vora Development Environment',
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

  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __APP_BUILD_DATE__: JSON.stringify(new Date().toISOString()),
  },
  build: {
    outDir: path.resolve(__dirname + '../../../static/vora'),
    emptyOutDir: true,

    // // Maximizing the size of assets that will be inlined as base64 strings
    // // (Keep vora_v2.js, vora_v2.css 2 files ONLY)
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

        /**
         * https://rollupjs.org/configuration-options/#output-entryfilenames
         *
         * @default - "[name]-[hash].js"
         */
        entryFileNames: 'js/vora_v2.js',
        /**
         * https://rollupjs.org/configuration-options/#output-chunkfilenames
         *
         * @default - "[name]-[hash].js"
         */
        chunkFileNames: '[name].js',
        /**
         * https://rollupjs.org/configuration-options/#output-assetfilenames
         *
         * @default - "assets/[name]-[hash][extname]"
         */
        assetFileNames: (assetInfo) => {
          switch (assetInfo.name) {
            case 'index.css':
              return 'css/vora_v2.css'

            default:
              return '[name].[ext]'
          }
        },
      },
    },
  },
})
