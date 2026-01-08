import { mande } from 'mande'

type FileUrl = string

class SuperposeClient {
  // readonly base = mande('http://172.16.1.203:8100')
  readonly base = mande('/vora/api/superpose')

  async health() {
    return await this.base.get('health')
  }

  /**
   * aligns reference file and mobile files must be pdb or cif format! not sdf!
   *
   * returns transformation matrices for each mobile file to align to the reference file
   * order of mobiles in the response matches the order of mobiles in the request
   */
  async alignTo(reference: File, mobiles: File[]) {
    const mobileWithUUIDs = mobiles.map((file, index) => ({
      file,
      uuid: String(index + 1).padStart(4, '0'),
    }))

    const request = {
      method: 'align',
      return_format: 'cif',
      reference_uuid: '0000',
      mobile_uuids: mobileWithUUIDs.map((mobile) => mobile.uuid),
    }

    const formData = new FormData()
    formData.append('reference', reference, reference.name)
    mobileWithUUIDs.forEach((mobile) => {
      formData.append('mobiles', mobile.file, mobile.file.name)
    })
    formData.append('request', JSON.stringify(request))

    type SuccessResponse = {
      job_id: string
      method: 'align' | 'super' | 'cealign'
      return_format: 'cif' | 'pdb'
      reference: FileUrl
      mobiles: FileUrl[]
      transformation_matrices: {
        filename: string
        name: string
        uuid: string
        matrix: number[] & { length: 16 }
      }[]
    }
    type FailureResponse = {
      job_id: string
      status: 'failed'
      error: string
    }

    const response = await this.base.post<SuccessResponse | FailureResponse>(
      'alignto',
      formData,
    )

    if ('status' in response && response.status === 'failed') {
      throw new Error(`${response.error}`)
    }

    return mobileWithUUIDs.map((mobile) => {
      const { matrix } = (
        response as SuccessResponse
      ).transformation_matrices.find((m) => m.uuid === mobile.uuid)!

      return {
        ...mobile,
        matrix,
      }
    })
  }
}

const superposeClient = new SuperposeClient()
export { superposeClient }
