import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevtools from 'vite-plugin-vue-devtools'
import TurboConsole from 'unplugin-turbo-console/vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/vora',
  plugins: [vue(), tailwindcss(), vueDevtools(), TurboConsole()],
})
