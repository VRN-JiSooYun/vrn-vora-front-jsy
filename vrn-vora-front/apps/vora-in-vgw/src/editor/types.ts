type EditorBox = {
  type: 'World'
  reference: string
}

type EditorGroup = EditorBox[]

type EditorLane = HorizontalEditorLane | VerticalEditorLane
type HorizontalEditorLane = {
  direction: 'Horizontal'
  children: [EditorLane | EditorGroup, ratio: number][]
}
type VerticalEditorLane = {
  direction: 'Vertical'
  children: [EditorLane | EditorGroup, ratio: number][]
}

export type EditorArea = EditorLane
