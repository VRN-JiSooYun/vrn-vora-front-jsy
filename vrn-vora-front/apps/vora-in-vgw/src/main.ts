import { createApp } from 'vue'

import router from './router'
import { createPinia } from 'pinia'
import { PiniaColada } from '@pinia/colada'

import '@vscode-elements/elements/dist/bundled.js'

// import monorepo components styles (if generated, uncomment below)
// import '@vrn-vora-front/components-base/style.css'
// import monorepo components styles (if generated, uncomment below)
// import '@vrn-vora-front/components-molstar/style.css'

import './styles/index.css'
import App from './App.vue'

import { useRCSBEntryIdsQuery } from './queries/rcsbEntryIds'

const app = createApp(App)
app.use(createPinia())
app.use(PiniaColada, {})
app.use(router)

app.mount('#app')

useRCSBEntryIdsQuery().refresh()
