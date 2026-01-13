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
}

const voraClient = new VORAClient()

export default voraClient
