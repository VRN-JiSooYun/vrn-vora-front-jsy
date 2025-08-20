import { mande } from 'mande'

type FileUrl = string

type JobInfo = {
  jobname: string
  program: string
  user_id: string
  protein: { filename: string; chain_ids: string[] }
  ligands: { name: string; smiles: string }[]
  gridbox: {
    center_x: number
    center_y: number
    center_z: number
    size_x: number
    size_y: number
    size_z: number
    spacing: number
  }
  nrun: number
  pka: { auto: number; ph: number }
}

type JobStatus = 'running' | 'completed' | 'failed'

type JobResult = {
  ligands: {
    name: string
    smiles: string
    results: {
      rank: number
      run_id: number
      cluster: string
      /**
       * @example - http://172.16.1.203:8000/download/{job_id}/{ligand_name}/i001_rank01_pose17.sdf
       */
      docked_sdf: FileUrl
      docking_score: number
      torsional_energy: number
      final_inter_energy: number
      internal_ligand_energy: number
    }[]
    /**
     * @example - http://172.16.1.203:8000/download/{job_id}/{ligand_name}/6LUB_A_i001.pdb
     */
    complex_pdb: FileUrl
  }[]
  /**
   * @example - http://172.16.1.203:8000/download/{job_id}/6LUB_A.pdb
   */
  protein: FileUrl
}

class DockingClient {
  readonly base = mande('/vora/api/docking')

  async adjustSMILES(smiles: string, ph: number) {
    type Response = { smiles: string }
    return await this.base.post<Response>('pka', { smiles, ph })
  }

  async validateSMILES(smiles: string) {
    type Response = { smiles: string; detail: string }
    return await this.base.post<Response>('smiles/validate', { smiles })
  }

  // TODO: used nowhere?
  async generate3DConformer(
    smiles: string,
    // generation_methods: string[],
    // max_attempts: number,
    // num_confs: number,
    // optimization_method: string,
    // max_iters: number,
    // return_format: string,
    // random_seed: number,
  ) {
    return await this.base.post('3dconformer', {
      smiles,
      generation_methods: ['ETKDG', 'ETKDGv2', 'ETKDGv3', 'srETKDGv3'],
      max_attempts: 1000,
      num_confs: 10,
      optimization_method: 'MMFF94s',
      max_iters: 1000,
      return_format: 'sdf',
      random_seed: 0,
    })
  }

  // TODO PARAMS
  async makeJob(file: File) {
    const formData = new FormData()
    formData.append('file', file, '6lub.pdb')
    formData.append(
      'request',
      JSON.stringify({
        jobname: '6lub_A',
        program: 'autodock_gpu',
        user_id: 'dohyeonkim',
        protein: { filename: '6lub.pdb', chain_ids: ['A'] },
        ligands: [
          {
            name: 'i001',
            smiles:
              'CC(C)n1c2cc(cc(c2c3c1cc(nc3)Nc4ccnc(n4)c5cnn(c5)S(=O)(=O)C6CC6)OCC(F)(F)F)N7CCN(CC7)C',
          },
        ],
        gridbox: {
          center_x: -50.868,
          center_y: -0.348,
          center_z: -19.762,
          size_x: 23,
          size_y: 23,
          size_z: 23,
        },
        nrun: 20,
        pka: { auto: true, ph: 7.4 },
      }),
    )

    type Response = {
      job_id: string
      job_info: JobInfo
    }
    return await this.base.post<Response>('dock', formData)
  }

  async getJobStatus(jobId: string) {
    type Response = {
      job_id: string
      job_info: JobInfo
      job_status: JobStatus
    }
    return await this.base.get<Response>(`status/${jobId}`)
  }
  async getJobResult(jobId: string) {
    type Response = {
      job_id: string
      job_info: JobInfo
      job_status: JobStatus
      job_result: JobResult
    }
    return await this.base.get<Response>(`result/${jobId}`)
  }
  async getJobFile(jobId: string, filename: string) {
    return await this.base
      .get<unknown, 'response'>(`download/${jobId}/${filename}`, {
        responseAs: 'response',
      })
      .then((res) => res.blob())
      .then((blob) => new File([blob], filename, { type: blob.type }))
  }
}

const dockingClient = new DockingClient()

export { dockingClient }
