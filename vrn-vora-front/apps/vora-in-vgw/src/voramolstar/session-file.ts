import type {
  VoraModelDeleteHistorySnapshot,
  VoraModelSessionSnapshot,
} from '@vrn-vora-front/components-molstar'

export const VORA_SESSION_FILE_EXTENSION = '.vora'
const VORA_SESSION_FILE_MAGIC = 'VORA'
const VORA_SESSION_FILE_VERSION = 1
const VORA_SESSION_FILE_SALT_LENGTH = 16
const VORA_SESSION_FILE_IV_LENGTH = 12
const VORA_SESSION_FILE_PBKDF2_ITERATIONS = 250000
const VORA_SESSION_FILE_MODE_PLAIN = 0
const VORA_SESSION_FILE_MODE_PASSWORD = 1
const VORA_SESSION_FILE_MODE_APP_KEY = 2

export type SessionFileModelKey = string

export type SessionFileExternalState = {
  pinnedModelKeys: SessionFileModelKey[]
  labelOverlays?: {
    residue: Array<{
      modelKey: SessionFileModelKey
      chainId: string
      authSeqId: number
    }>
    atom: Array<{
      modelKey: SessionFileModelKey
      chainId: string
      authSeqId: number
    }>
  }
  atomReprs?: Array<{
    modelKey: SessionFileModelKey
    chainId: string
    authSeqId: number
    repr?:
      | 'line'
      | 'stick-very-thin'
      | 'stick-thin'
      | 'stick-medium'
      | 'stick-thick'
      | 'stick-very-thick'
      | 'ball-and-stick'
      | 'spacefill'
    color?: number
    colorTarget?: 'all' | 'carbon'
    hydrogenMode?: 'all' | 'non-polar'
  }>
}

export type SessionFileSnapshot = {
  modelKeys: SessionFileModelKey[]
  models: Array<{
    key: SessionFileModelKey
    label: string
    snapshot: VoraModelSessionSnapshot
  }>
}

export type SessionFileModelDelta = {
  key: SessionFileModelKey
  label: string
  before: VoraModelSessionSnapshot
  after: VoraModelSessionSnapshot
}

export type SessionFileHistoryEntry =
  | {
      id: number
      label: string
      detail?: string
      createdAt: number
      kind: 'baseline'
      modelKeys: SessionFileModelKey[]
      snapshot: SessionFileSnapshot
      externalState: SessionFileExternalState
    }
  | {
      id: number
      label: string
      detail?: string
      createdAt: number
      kind: 'delta'
      modelKeys: SessionFileModelKey[]
      deltas: SessionFileModelDelta[]
      externalBefore: SessionFileExternalState
      externalAfter: SessionFileExternalState
    }
  | {
      id: number
      label: string
      detail?: string
      createdAt: number
      kind: 'atom-color'
      modelKeys: SessionFileModelKey[]
      deltas: Array<{
        key: SessionFileModelKey
        label: string
        before: VoraModelSessionSnapshot['atomColors']
        after: VoraModelSessionSnapshot['atomColors']
      }>
    }
  | {
      id: number
      label: string
      detail?: string
      createdAt: number
      kind: 'delete'
      modelKeys: SessionFileModelKey[]
      deltas: Array<{
        key: SessionFileModelKey
        label: string
        before: VoraModelDeleteHistorySnapshot
        after: VoraModelDeleteHistorySnapshot
      }>
    }
  | {
      id: number
      label: string
      detail?: string
      createdAt: number
      kind: 'polymer-color'
      modelKeys: SessionFileModelKey[]
      deltas: Array<{
        key: SessionFileModelKey
        label: string
        before: VoraModelSessionSnapshot['polymerCartoonColors']
        after: VoraModelSessionSnapshot['polymerCartoonColors']
      }>
    }

export type VoraSessionFilePayload = {
  version: 1
  savedAt: string
  app: {
    name: 'VORA'
    feature: 'session-file'
  }
  entries: Array<{
    entryKey: string
    label: string
    format: 'mmcif' | 'pdb' | 'sdf'
    filename: string
    dataBase64: string
    models: Array<{
      key: SessionFileModelKey
      label: string
      metadata: {
        stars: 0 | 1 | 2 | 3
        memo: string
      }
      snapshot: VoraModelSessionSnapshot
    }>
  }>
  externalState: SessionFileExternalState
  history: {
    entries: SessionFileHistoryEntry[]
    index: number
  }
}

export type SessionFileEncryptionMode = 'plain' | 'password'
export type SessionFileHandle = FileSystemFileHandle

function getDefaultSessionFileKey() {
  const key = import.meta.env.VITE_SESSION_FILE_DEFAULT_KEY?.trim()
  return key != null && key.length > 0 ? key : undefined
}

export function hasDefaultSessionFileEncryptionKey() {
  return getDefaultSessionFileKey() != null
}

declare global {
  interface Window {
    showOpenFilePicker?: (options?: {
      multiple?: boolean
      excludeAcceptAllOption?: boolean
      types?: Array<{
        description?: string
        accept: Record<string, string[]>
      }>
    }) => Promise<FileSystemFileHandle[]>
    showSaveFilePicker?: (options?: {
      suggestedName?: string
      excludeAcceptAllOption?: boolean
      types?: Array<{
        description?: string
        accept: Record<string, string[]>
      }>
    }) => Promise<FileSystemFileHandle>
  }
}

function getSubtleCrypto() {
  const cryptoApi = globalThis.crypto?.subtle
  if (cryptoApi == null) {
    throw new Error('This browser does not support encrypted session saving.')
  }
  return cryptoApi
}

function getSessionFilePickerOptions() {
  return [
    {
      description: 'VORA Session File',
      accept: {
        'application/octet-stream': [VORA_SESSION_FILE_EXTENSION],
      },
    },
  ]
}

export function supportsFileSystemAccessApi() {
  return (
    typeof window !== 'undefined' &&
    typeof window.showOpenFilePicker === 'function' &&
    typeof window.showSaveFilePicker === 'function'
  )
}

function getRandomValues(length: number) {
  const bytes = new Uint8Array(length)
  globalThis.crypto.getRandomValues(bytes)
  return bytes
}

export function arrayBufferToBase64(buffer: ArrayBuffer) {
  const bytes = new Uint8Array(buffer)
  let binary = ''
  const chunkSize = 0x8000
  for (let index = 0; index < bytes.length; index += chunkSize) {
    const chunk = bytes.subarray(index, index + chunkSize)
    binary += String.fromCharCode(...chunk)
  }
  return btoa(binary)
}

export function base64ToUint8Array(base64: string) {
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index)
  }
  return bytes
}

async function deriveAesKey(password: string, salt: Uint8Array) {
  const subtle = getSubtleCrypto()
  const baseKey = await subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveKey'],
  )

  const saltBuffer = salt.buffer.slice(
    salt.byteOffset,
    salt.byteOffset + salt.byteLength,
  ) as ArrayBuffer

  return subtle.deriveKey(
    {
      name: 'PBKDF2',
      hash: 'SHA-256',
      salt: saltBuffer,
      iterations: VORA_SESSION_FILE_PBKDF2_ITERATIONS,
    },
    baseKey,
    {
      name: 'AES-GCM',
      length: 256,
    },
    false,
    ['encrypt', 'decrypt'],
  )
}

function toArrayBuffer(bytes: Uint8Array) {
  return bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength,
  ) as ArrayBuffer
}

export async function createSessionFileBlob(
  payload: VoraSessionFilePayload,
  options?: {
    password?: string
  },
) {
  const plainBytes = new TextEncoder().encode(JSON.stringify(payload))
  const password = options?.password?.trim()
  const defaultKey = getDefaultSessionFileKey()

  if ((password == null || password.length === 0) && defaultKey == null) {
    const headerLength =
      VORA_SESSION_FILE_MAGIC.length +
      1 +
      1 +
      VORA_SESSION_FILE_SALT_LENGTH +
      VORA_SESSION_FILE_IV_LENGTH
    const result = new Uint8Array(headerLength + plainBytes.length)

    result.set(new TextEncoder().encode(VORA_SESSION_FILE_MAGIC), 0)
    result[VORA_SESSION_FILE_MAGIC.length] = VORA_SESSION_FILE_VERSION
    result[VORA_SESSION_FILE_MAGIC.length + 1] = VORA_SESSION_FILE_MODE_PLAIN
    result.set(plainBytes, headerLength)

    return new Blob([result], {
      type: 'application/octet-stream',
    })
  }

  const subtle = getSubtleCrypto()
  const salt = getRandomValues(VORA_SESSION_FILE_SALT_LENGTH)
  const iv = getRandomValues(VORA_SESSION_FILE_IV_LENGTH)
  const encryptionSecret =
    password != null && password.length > 0 ? password : defaultKey!
  const key = await deriveAesKey(encryptionSecret, salt)
  const cipherBuffer = await subtle.encrypt(
    {
      name: 'AES-GCM',
      iv: toArrayBuffer(iv),
    },
    key,
    toArrayBuffer(plainBytes),
  )
  const cipherBytes = new Uint8Array(cipherBuffer)

  const headerLength =
    VORA_SESSION_FILE_MAGIC.length + 1 + 1 + salt.length + iv.length
  const result = new Uint8Array(headerLength + cipherBytes.length)

  result.set(new TextEncoder().encode(VORA_SESSION_FILE_MAGIC), 0)
  result[VORA_SESSION_FILE_MAGIC.length] = VORA_SESSION_FILE_VERSION
  result[VORA_SESSION_FILE_MAGIC.length + 1] =
    password != null && password.length > 0
      ? VORA_SESSION_FILE_MODE_PASSWORD
      : VORA_SESSION_FILE_MODE_APP_KEY
  result.set(salt, VORA_SESSION_FILE_MAGIC.length + 2)
  result.set(iv, VORA_SESSION_FILE_MAGIC.length + 2 + salt.length)
  result.set(cipherBytes, headerLength)

  return new Blob([result], {
    type: 'application/octet-stream',
  })
}

export type SessionFileMode = 'plain' | 'password' | 'app_key' | 'unknown'

export async function peekSessionFileMode(
  file: File,
): Promise<SessionFileMode> {
  const bytes = new Uint8Array(
    await file.slice(0, VORA_SESSION_FILE_MAGIC.length + 2).arrayBuffer(),
  )
  if (bytes.length < VORA_SESSION_FILE_MAGIC.length + 2) return 'unknown'

  const magic = new TextDecoder().decode(
    bytes.subarray(0, VORA_SESSION_FILE_MAGIC.length),
  )
  if (magic !== VORA_SESSION_FILE_MAGIC) return 'unknown'

  const mode = bytes[VORA_SESSION_FILE_MAGIC.length + 1]
  if (mode === VORA_SESSION_FILE_MODE_PLAIN) return 'plain'
  if (mode === VORA_SESSION_FILE_MODE_PASSWORD) return 'password'
  if (mode === VORA_SESSION_FILE_MODE_APP_KEY) return 'app_key'
  return 'unknown'
}

export async function readSessionFile(
  file: File,
  options?: {
    password?: string
  },
) {
  const bytes = new Uint8Array(await file.arrayBuffer())
  const minLength =
    VORA_SESSION_FILE_MAGIC.length +
    1 +
    1 +
    VORA_SESSION_FILE_SALT_LENGTH +
    VORA_SESSION_FILE_IV_LENGTH +
    1

  if (bytes.length < minLength) {
    throw new Error('Invalid session file format.')
  }

  const magic = new TextDecoder().decode(
    bytes.subarray(0, VORA_SESSION_FILE_MAGIC.length),
  )
  if (magic !== VORA_SESSION_FILE_MAGIC) {
    throw new Error('This is not a VORA session file.')
  }

  const version = bytes[VORA_SESSION_FILE_MAGIC.length]
  if (version !== VORA_SESSION_FILE_VERSION) {
    throw new Error('Unsupported session file version.')
  }

  const mode = bytes[VORA_SESSION_FILE_MAGIC.length + 1]
  const saltStart = VORA_SESSION_FILE_MAGIC.length + 2
  const ivStart = saltStart + VORA_SESSION_FILE_SALT_LENGTH
  const payloadStart = ivStart + VORA_SESSION_FILE_IV_LENGTH

  if (mode === VORA_SESSION_FILE_MODE_PLAIN) {
    return JSON.parse(
      new TextDecoder().decode(bytes.subarray(payloadStart)),
    ) as VoraSessionFilePayload
  }

  if (
    mode !== VORA_SESSION_FILE_MODE_PASSWORD &&
    mode !== VORA_SESSION_FILE_MODE_APP_KEY
  ) {
    throw new Error('Unsupported session file encryption mode.')
  }

  const password = options?.password?.trim()
  const defaultKey = getDefaultSessionFileKey()
  const decryptionSecret =
    mode === VORA_SESSION_FILE_MODE_PASSWORD ? password : defaultKey

  if (decryptionSecret == null || decryptionSecret.length === 0) {
    throw new Error(
      mode === VORA_SESSION_FILE_MODE_PASSWORD
        ? 'This session file requires a password.'
        : 'This session file requires the app default encryption key.',
    )
  }

  const salt = bytes.subarray(saltStart, ivStart)
  const iv = bytes.subarray(ivStart, payloadStart)
  const cipherBytes = bytes.subarray(payloadStart)

  const subtle = getSubtleCrypto()
  const key = await deriveAesKey(decryptionSecret, salt)

  try {
    const plainBuffer = await subtle.decrypt(
      {
        name: 'AES-GCM',
        iv: toArrayBuffer(iv),
      },
      key,
      toArrayBuffer(cipherBytes),
    )
    return JSON.parse(
      new TextDecoder().decode(new Uint8Array(plainBuffer)),
    ) as VoraSessionFilePayload
  } catch {
    throw new Error(
      'Failed to decrypt the session file. Please check the password.',
    )
  }
}

export function downloadBlob(blob: Blob, filename: string) {
  const objectUrl = URL.createObjectURL(blob)

  try {
    const anchor = document.createElement('a')
    anchor.href = objectUrl
    anchor.download = filename
    anchor.click()
  } finally {
    URL.revokeObjectURL(objectUrl)
  }
}

export async function openSessionFileWithPicker() {
  if (!supportsFileSystemAccessApi()) {
    throw new Error('This browser does not support direct file access.')
  }

  const [handle] = await window.showOpenFilePicker!({
    multiple: false,
    excludeAcceptAllOption: true,
    types: getSessionFilePickerOptions(),
  })

  if (handle == null) {
    throw new Error('No session file was selected.')
  }

  return {
    handle,
    file: await handle.getFile(),
  }
}

export async function saveSessionFileWithPicker(
  blob: Blob,
  suggestedName: string,
) {
  if (!supportsFileSystemAccessApi()) {
    throw new Error('This browser does not support direct file saving.')
  }

  const handle = await window.showSaveFilePicker!({
    suggestedName,
    excludeAcceptAllOption: true,
    types: getSessionFilePickerOptions(),
  })

  const writable = await handle.createWritable()
  try {
    await writable.write(blob)
  } finally {
    await writable.close()
  }

  return handle
}

export async function overwriteSessionFile(
  handle: SessionFileHandle,
  blob: Blob,
) {
  const writable = await handle.createWritable()
  try {
    await writable.write(blob)
  } finally {
    await writable.close()
  }
}

export function buildDefaultSessionFilename(date = new Date()) {
  const pad = (value: number) => String(value).padStart(2, '0')
  return [
    'vora_session_',
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
    '_',
    pad(date.getHours()),
    pad(date.getMinutes()),
    pad(date.getSeconds()),
    VORA_SESSION_FILE_EXTENSION,
  ].join('')
}
