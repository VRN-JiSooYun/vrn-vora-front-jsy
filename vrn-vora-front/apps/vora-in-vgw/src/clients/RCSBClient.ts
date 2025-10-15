class RCSBClient {
  async getEntryIds() {
    return fetch(
      'https://data.rcsb.org/rest/v1/holdings/current/entry_ids',
    ).then((res) => res.json() as Promise<string[]>)
  }
  getPDBUrl(id: string, format: 'cif' | 'pdb' = 'cif') {
    // https://files.rcsb.org/download/6LUB.cif
    return `https://files.rcsb.org/download/${id}.${format}`
  }
}

const rcsbClient = new RCSBClient()

export { rcsbClient }
