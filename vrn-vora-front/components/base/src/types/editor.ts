export type EditorArea = {
  root: Editor | null
  activeEditor: Editor | null
}

// export type EditorArea = {
//   root: EditorPane
//   activeEditor: Editor | null
// }
// type EditorPane = {
//   direction: 'Horizontal' | 'Vertical'
//   items:
//     | [left: EditorPane | EditorGroup, right: EditorPane | EditorGroup]
//     | [EditorGroup]
//     | []
// }

// type EditorGroup = Editor[]

type Editor = {
  type: 'World'
}
