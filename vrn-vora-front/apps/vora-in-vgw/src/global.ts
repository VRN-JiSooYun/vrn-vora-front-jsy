if (import.meta.env.DEV) {
  // @ts-expect-error Mocking global variable from django template
  globalThis._TRK_USERID = 'kimvora@example.com'
  // @ts-expect-error Mocking global variable from django template
  globalThis._TRK_USERNM = '김보라'
  // @ts-expect-error CODENAME on development
  globalThis.CODENAME = 'DEVELOPMENT'
}
if (import.meta.env.PROD) {
  // @ts-expect-error CODENAME on production
  globalThis.CODENAME = 'ATELIERRYZA'
}
