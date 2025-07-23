import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevtools from 'vite-plugin-vue-devtools'
import TurboConsole from 'unplugin-turbo-console/vite'
import tailwindcss from '@tailwindcss/vite'
import dts from 'vite-plugin-dts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    vueDevtools(),
    TurboConsole(),
    dts({
      tsconfigPath: 'tsconfig.app.json',
    }),
  ],
  server: {
    port: 20002,
    host: '0.0.0.0',
  },
  build: {
    lib: {
      entry: 'src/index.ts',
      name: '@vrn-vora-front/components-molstar',
      fileName: 'index',
      cssFileName: 'style',
      formats: ['es'],
    },
    rollupOptions: {
      external: ['@tailwindcss/vite', 'tailwindcss', /^molstar/, 'rxjs', 'vue'],
    },
  },
})
