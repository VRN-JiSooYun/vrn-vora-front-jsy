import type { EditorArea } from '../editor/types'

export type Session = {
  meta: {
    id: string // UUID
    description: string
    createdAt: string
    updatedAt: string
  }

  resources: Record<string, unknown>

  editors: EditorArea
}
