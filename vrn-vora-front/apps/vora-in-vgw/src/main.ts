import { createApp } from 'vue'

import router from './router'
import { createPinia } from 'pinia'
import { PiniaColada } from '@pinia/colada'

// import monorepo components styles (if generated, uncomment below)
import '@vrn-vora-front/components-base/style.css'
// import monorepo components styles (if generated, uncomment below)
// import '@vrn-vora-front/components-molstar/style.css'

import './global'

import './styles/cursor'
import './styles/index.css'
import App from './App.vue'

import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community'
ModuleRegistry.registerModules([AllCommunityModule])

const appEnv = import.meta.env.VITE_APP_ENV
if (appEnv) {
  let prefix: string
  switch (appEnv) {
    case 'dev':
      prefix = 'DEV'
      break
    case 'dev-thmoon':
      prefix = 'DEV-THMOON'
      break
    case 'stg':
      prefix = 'STG'
      break
    case 'local':
    default:
      prefix = 'LOCAL'
      break
  }
  document.title = `[${prefix}] VORA`
}

const app = createApp(App)
app.use(createPinia())
app.use(PiniaColada, {})
app.use(router)

app.mount('#app')
