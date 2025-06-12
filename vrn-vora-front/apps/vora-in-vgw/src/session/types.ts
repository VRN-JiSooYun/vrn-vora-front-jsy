import type { LayoutState, EditorArea } from '@vrn-vora-front/components-base'

export type Session = {
  meta: Meta

  resources: Record<string, Resource>

  layout: LayoutState
  editor: EditorArea
}

type Meta = {
  id: string // UUID
  description: string
  createdAt: string
  updatedAt: string
}

type Resource = {
  format: ''
  data: string
}
