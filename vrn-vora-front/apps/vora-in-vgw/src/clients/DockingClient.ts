import { addMonths, startOfMonth } from 'date-fns'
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

type JobResult = {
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

  async makeJob(
    jobname: string,
    user_id: string,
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
        user_id,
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

  async getRunningJobs(userId: string) {
    const sql =
      "SELECT id, name, created_at, status FROM docking_jobs WHERE user_id = :uid AND status NOT IN ('failed', 'completed') AND created_at >= now() - interval '7 days'"
    const params = { uid: userId }

    type Response = {
      id: string
      name: string
      created_at: string
      status: JobStatus
    }
    return this.#queryDB<Response>(sql, params)
  }

  async listJobsOnMonth(userId: string, month: Date) {
    const sql =
      'SELECT id, name, created_at, ended_at, status FROM docking_jobs WHERE user_id = :uid AND created_at >= :sd AND created_at < :ed ORDER BY created_at DESC'

    const params = {
      uid: userId,
      sd: startOfMonth(month).toISOString(),
      ed: startOfMonth(addMonths(month, 1)).toISOString(),
    }

    type Row = {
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
      status: JobStatus
    }
    return this.#queryDB<Row>(sql, params)
  }

  async getJob(jobId: string, userId: string) {
    const sql = 'SELECT * FROM docking_jobs WHERE user_id = :uid and id = :jid'
    const params = {
      uid: userId,
      jid: jobId,
    }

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
      result: JobResult
      /**
       * Etc/UTC based local time string
       */
      created_at: string
      /**
       * Etc/UTC based local time string
       */
      ended_at?: string | null
    }
    return this.#queryDB<Row>(sql, params, 1, 0).then((res) => res.rows[0])
  }
  /**
   * param 사용할 때는 sql에 :paramName 형태로 사용
   *
   * params 없을때는 빈 obj === {}
   *
   * 결과 값은 SQL query에 따라 달라짐
   *
   * PostgreSQL 문법을 따름
   */
  async #queryDB<Row = unknown>(
    sql: string,
    params: Record<string, string | number>,
    limit?: number,
    offset?: number,
  ) {
    type Response = { row_count: number; rows: Row[] }
    return await this.base.post<Response>('query_db', {
      sql,
      params,
      limit,
      offset,
    })
  }
}

const dockingClient = new DockingClient()

export { dockingClient }
