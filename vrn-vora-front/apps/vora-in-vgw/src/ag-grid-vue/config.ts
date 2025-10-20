import { colorSchemeLightWarm, themeBalham } from 'ag-grid-community'

const AgGridTheme = themeBalham.withPart(colorSchemeLightWarm).withParams({
  fontFamily: 'Mona Sans',
  backgroundColor: 'rgba(255, 255, 255, 0.3)',
})

export { AgGridTheme }
