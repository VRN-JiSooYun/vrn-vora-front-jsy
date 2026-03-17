/// <reference types="vite/client" />
/// <reference types="unplugin-icons/types/vue" />

// https://github.com/vueuse/vueuse/issues/1709
/// <reference types="@types/web-bluetooth" />

interface ImportMetaEnv {
  readonly VITE_APP_ENV?: 'local' | 'dev' | 'dev-thmoon' | 'stg'
}
