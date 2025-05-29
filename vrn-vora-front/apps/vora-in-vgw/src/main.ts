import { createApp } from 'vue'

import router from './router'
import { createPinia } from 'pinia'
import { PiniaColada } from '@pinia/colada'

// [Tailwind CSS](https://tailwindcss.com)
import './tailwind.css'

// [@vscode/codicons](https://github.com/microsoft/vscode-codicons)
// [Codicon Search](https://microsoft.github.io/vscode-codicons/dist/codicon.html)
import '../node_modules/@vscode/codicons/dist/codicon.css'

// import '@vrn-vora-front/components-base/style.css'
import '@vrn-vora-front/components-molstar/style.css'

import App from './App.vue'

const app = createApp(App)
app.use(createPinia())
app.use(PiniaColada, {})
app.use(router)

app.mount('#app')
