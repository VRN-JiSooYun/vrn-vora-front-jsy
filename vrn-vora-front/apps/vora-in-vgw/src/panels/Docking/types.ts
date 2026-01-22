export type LigandForDocking = {
  name: string
  smiles: string
  ph: number
  pkaAdjust: boolean
}

export type SetMakeFormParams = {
  program: 'autodock_gpu' | 'glide'
  proteinChains: { id: string; entryRef: string; chain: string }[]
  ligands: LigandForDocking[]
  dockingBox: {
    centerX: number
    centerY: number
    centerZ: number
    width: number
    height: number
    depth: number
  }
  pose: number
  jobName: string
}
