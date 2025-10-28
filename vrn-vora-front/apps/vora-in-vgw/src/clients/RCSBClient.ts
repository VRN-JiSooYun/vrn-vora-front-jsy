// https://www.rcsb.org/docs/programmatic-access/web-apis-overview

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

  /**
   * https://models.rcsb.org/#
   */
  getPDBFileFromModelServer(id: string): Promise<File> {
    const url = `https://models.rcsb.org/v1/${id}/full?encoding=cif&copy_all_categories=true&download=true`
    return fetch(url).then(async (res) => {
      if (!res.ok)
        throw new Error(
          `Failed to fetch PDB (secondary) for ${id}: ${res.status}`,
        )
      const blob = await res.blob()
      return new File([blob], `${id}.cif`, {
        type: blob.type || 'chemical/x-cif',
      })
    })
  }
}

const rcsbClient = new RCSBClient()

export { rcsbClient }
