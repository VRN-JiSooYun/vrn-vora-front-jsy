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
  pka: { auto: true; ph: number } | { auto: false }
}

type JobStatus = 'running' | 'completed' | 'failed'

type SuccessJobResult = {
  /**
   * 수소가 추가된 단백질 체인이 들어있음 이거도 결과로 제공됨 (input protein + hydrogen)
   *
   * @example - http://172.16.1.203:8000/download/{job_id}/6LUB_A.pdb
   */
  protein: FileUrl

  ligands: {
    name: string
    smiles: string
    results: {
      rank: number
      run_id: number
      cluster: string
      /**
       * normal result file for each result (ligand x pose)
       *
       * @example - http://172.16.1.203:8000/download/{job_id}/{ligand_name}/i001_rank01_pose17.sdf
       */
      docked_sdf: FileUrl
      pose_score: number
      docking_score: number
      torsional_energy: number
      final_inter_energy: number
      internal_ligand_energy: number
    }[]
    /**
     * all results are combined into a single file (legacy for vora v1)
     *
     * @example - http://172.16.1.203:8000/download/{job_id}/{ligand_name}/6LUB_A_i001.pdb
     */
    complex_pdb: FileUrl
    /**
     * all results are combined into a single file
     *
     * @example - http://172.16.1.203:8000/download/{job_id}/{ligand_name}/251014_kimvora_6LUB_A_i001.sdf
     */
    docked_poses_sdf: FileUrl
  }[]
}

type FailJobResult = {
  error_message: string
  error_type: string
}

class DockingClient {
  readonly base = mande('/vora/api/docking')

  async health() {
    return await this.base.get('health')
  }

  async adjustSMILES(smiles: string, ph: number) {
    type Response = { smiles: string }
    return await this.base.post<Response>('pka', { smiles, ph })
  }

  async validateSMILES(smiles: string) {
    type Response = { smiles: string; detail: string }
    return await this.base.post<Response>('smiles/validate', { smiles })
  }

  /**
   * Make 2D smiles to 3D (sdf, pdb, cif ...)
   *
   * will be used for docking and ESP Surface (ligand interaction)
   *
   * currently, not used in vora v1
   */
  async generate3DConformer(
    smiles: string,
    options: {
      generation_methods?: string[]
      num_confs?: number
      optimization_method?: string
      return_format?: string
    } = {},
  ) {
    const {
      generation_methods = ['ETKDGv3'],
      num_confs = 3,
      optimization_method = 'MMFF94s',
      return_format = 'sdf',
    } = options

    return await this.base.post<{
      generation_method: string
      energy: number
      conformer: string
      format: string
    }>('3dconformer', {
      smiles,
      generation_methods,
      max_attempts: 1000,
      num_confs,
      optimization_method,
      max_iters: 1000,
      return_format,
      random_seed: 0,
    })
  }

  async makeJob(
    jobname: string,
    /**
     * A for Autodock GPU,
     *
     * G for Glide
     */
    program: 'autodock_gpu' | 'glide',
    /**
     * file should have a proper name, e.g. '6LUB_A.pdb'
     *
     * text-based cif, pdb are supported.
     */
    protein: { file: File; chain_ids: string[] },
    ligands: { name: string; smiles: string }[],
    pka: { auto: false } | { auto: true; ph: number },
    gridbox: {
      center_x: number
      center_y: number
      center_z: number
      size_x: number
      size_y: number
      size_z: number
    },
    nrun: number, // POSE number
  ) {
    const formData = new FormData()
    formData.append('file', protein.file, protein.file.name)
    formData.append(
      'request',
      JSON.stringify({
        jobname,
        program,
        protein: { filename: protein.file.name, chain_ids: protein.chain_ids },
        ligands,
        pka,
        gridbox,
        nrun,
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

  async getJobFile(jobId: string, filename: string) {
    return await this.base
      .get<unknown, 'response'>(`download/${jobId}/${filename}`, {
        responseAs: 'response',
      })
      .then((res) => res.blob())
      .then((blob) => new File([blob], filename, { type: blob.type }))
  }

  /**
   * This endpoint has a cookie-based AuthN check. (Django session auth)
   *
   * And using userinfo to retrieve running jobs of the logged-in user.
   */
  async getMyJobsOnRunning() {
    type Row = {
      id: string
      name: string
      /**
       * Etc/UTC based local time string
       */
      created_at: string
      status: JobStatus
    }
    return this.base.get<{
      row_count: number
      rows: Row[]
    }>('my-jobs/running')
  }

  /**
   * This endpoint has a cookie-based AuthN check. (Django session auth)
   *
   * And using userinfo to retrieve jobs of the logged-in user.
   */
  async listMyJobsOnMonth(month: Date) {
    type Row =
      | {
          id: string
          name: string
          /**
           * Etc/UTC based local time string
           */
          created_at: string
          /**
           * Etc/UTC based local time string
           */
          ended_at?: string | null
          status: 'completed'
          result: SuccessJobResult
        }
      | {
          id: string
          name: string
          /**
           * Etc/UTC based local time string
           */
          created_at: string
          /**
           * Etc/UTC based local time string
           */
          ended_at?: string | null
          status: 'failed'
          result?: FailJobResult
        }
      | {
          id: string
          name: string
          /**
           * Etc/UTC based local time string
           */
          created_at: string
          /**
           * Etc/UTC based local time string
           */
          ended_at?: string | null
          status: 'running'
        }

    return this.base.get<{
      row_count: number
      rows: Row[]
    }>(`my-jobs/on-month/${month.getFullYear()}/${month.getMonth() + 1}`)
  }

  /**
   * This endpoint has a cookie-based AuthN check. (Django session auth)
   *
   * And using userinfo to retrieve the job of the logged-in user.
   */
  async getMyJob(jobId: string) {
    type Row = {
      id: string
      name: string
      program: string
      params: {
        pka: { auto: number }
        nrun: number
        gridbox: {
          center_x: number
          center_y: number
          center_z: number
          size_x: number
          size_y: number
          size_z: number
          spacing: number
        }
        jobname: string
        ligands: { name: string; smiles: string }[]
        program: string
        protein: { filename: string; chain_ids: string[] }
        user_id: string
      }
      user_id: string
      status: JobStatus | null
      result: SuccessJobResult
      /**
       * Etc/UTC based local time string
       */
      created_at: string
      /**
       * Etc/UTC based local time string
       */
      ended_at?: string | null
      /**
       * virtual url for original pdbx file
       *
       * @example - 'http://docking-storage:9000/docking-storage/ea6213ed-6aaa-4828-a7d6-18433d23ee5a/8UW9_A_B_E17K_TERREMOTO.cif'
       */
      original_pdb: string
      /**
       * virtual url for prepared pdb file
       *
       * @example - 'http://docking-storage:9000/docking-storage/ea6213ed-6aaa-4828-a7d6-18433d23ee5a/8UW9_A_B_E17K_TERREMOTO_A.pdb'
       */
      prepared_pdb: string
    }
    return await this.base
      .get<{
        row_count: number
        rows: Row[]
      }>(`my-jobs/${jobId}`)
      .then((res) => res.rows[0])
  }
}

const dockingClient = new DockingClient()

export { dockingClient }
