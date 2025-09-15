import { createApp } from 'vue'

import router from './router'
import { createPinia } from 'pinia'
import { PiniaColada } from '@pinia/colada'

// import monorepo components styles (if generated, uncomment below)
// import '@vrn-vora-front/components-base/style.css'
// import monorepo components styles (if generated, uncomment below)
// import '@vrn-vora-front/components-molstar/style.css'

import './styles/cursor'
import './styles/index.css'
import App from './App.vue'

import { useRCSBEntryIdsQuery } from './queries/rcsbEntryIds'

if (import.meta.env.DEV) {
  // @ts-expect-error Mocking global variable from django template
  globalThis._TRK_USERID = 'kimVORA'
  // @ts-expect-error Mocking global variable from django template
  globalThis._TRK_USERNM = '김보라'
  // @ts-expect-error CODENAME on development
  globalThis.CODENAME = 'DEVELOPMENT'
}
if (import.meta.env.PROD) {
  // @ts-expect-error CODENAME on production
  globalThis.CODENAME = 'ATELIERRYZA'
}

const app = createApp(App)
app.use(createPinia())
app.use(PiniaColada, {})
app.use(router)

app.mount('#app')

useRCSBEntryIdsQuery().refresh()
