/// <reference types="vite/client" />

// vite-env.d.ts
declare const __APP_VERSION__: string
declare const __APP_BUILD_DATE__: string

interface ImportMetaEnv {
  readonly VITE_SESSION_FILE_DEFAULT_KEY?: string
  readonly VITE_APP_ENV?: 'local' | 'dev' | 'dev-thmoon' | 'stg'
}

