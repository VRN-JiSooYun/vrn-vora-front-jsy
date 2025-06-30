import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import Icons from 'unplugin-icons/vite'
import tailwindcss from '@tailwindcss/vite'
import dts from 'vite-plugin-dts'
import vueDevtools from 'vite-plugin-vue-devtools'
import TurboConsole from 'unplugin-turbo-console/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag.startsWith('vscode-'),
        },
      },
    }),
    Icons({
      /* options */
    }),
    tailwindcss(),
    vueDevtools(),
    TurboConsole(),
    dts({
      tsconfigPath: 'tsconfig.app.json',
    }),
  ],
  server: {
    port: 20001,
    host: '0.0.0.0',
  },
  build: {
    lib: {
      entry: 'src/index.ts',
      name: '@vrn-vora-front/components-base',
      fileName: 'index',
      cssFileName: 'style',
      formats: ['es'],
    },
    rollupOptions: {
      external: ['@tailwindcss/vite', '@vueuse/core', 'tailwindcss', 'vue'],
    },
  },
})
