import { mande } from 'mande'

class VORAClient {
  readonly base = mande('/vora/api/vora')

  async health() {
    return await this.base.get('health')
  }

  async convert(inputType: 'cif', outputType: 'sdf' | 'pdb', file: File) {
    const formData = new FormData()
    formData.append('inputFile', file)
    formData.append('inputType', inputType)
    formData.append('outputType', outputType)

    const response = await this.base
      .post('convert', formData, {
        responseAs: 'response',
      })
      .then((res) => res.blob())
      .then((b) => new File([b], `output.${outputType}`, { type: b.type }))

    return response
  }

  async makeFMOJob(
    request:
      | {
          mode: 'complex'
          pdb_file: File
          method: 'MP2' | 'DFTB'
          truncation: number
          water: number
          jobName: string
        }
      | {
          mode: 'seperate'
          pdb_file: File
          sdf_file: File
          method: 'MP2' | 'DFTB'
          truncation: number
          water: number
          jobName: string
        },
  ) {
    const formData = new FormData()

    formData.append('pdb_file', request.pdb_file, request.pdb_file.name)
    if (request.mode === 'seperate')
      formData.append('sdf_file', request.sdf_file, request.sdf_file.name)

    formData.append('name', request.jobName)
    formData.append('tp', request.mode === 'seperate' ? 'FMO_SDF' : 'FMO_PDB')
    formData.append('method', request.method)
    formData.append('truncation', request.truncation.toString())
    formData.append('water', request.water.toString())
    formData.append('priority', 'USER')
    // user_id will be added in the backend based on the session

    type Response = unknown
    return await this.base.post<Response>('fmo', formData)
  }
}

const voraClient = new VORAClient()

export default voraClient
