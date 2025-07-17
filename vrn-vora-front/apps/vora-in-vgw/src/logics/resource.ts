async function loadFile(): Promise<File[]> {
  const fileInput = document.createElement('input')
  fileInput.type = 'file'
  fileInput.multiple = true // Allow multiple file selection
  fileInput.accept = '.cif,.pdb' // Accept CIF, PDB

  return new Promise<File[]>((resolve) => {
    fileInput.onchange = () => {
      const selectedFiles = fileInput.files
      if (selectedFiles && selectedFiles.length > 0) {
        resolve([...selectedFiles])
      } else {
        resolve([])
      }
    }
    fileInput.onabort = () => {
      resolve([])
    }
    fileInput.onerror = () => {
      resolve([])
    }

    fileInput.click() // Trigger the file input dialog
  })
}

async function loadFromVgwPrivateUrl(url: string) {
  // Example url: /media/raw_datas/structure/{random_id}/{filename}.{extension}
  // Extension is usually pdb

  return fetch(url).then(async (res) => {
    if (res.ok) {
      const lastSegement = url.split('/').pop()!
      // Extract name and format from the URL
      const name = lastSegement.split('.')[0]
      const format = lastSegement.split('.').pop()

      if (name == null || format == null || format === '') {
        throw new Error(
          `Invalid file name or format extracted from URL: ${url}`,
        )
      }

      const blob = await res.blob()
      const file = new File([blob], `${name}.${format}`)
      return file
    } else {
      throw new Error(`Failed to fetch file: ${res.statusText}`)
    }
  })
}

async function loadFromRCSB(id: string, format = 'cif'): Promise<File> {
  // https://files.rcsb.org/download/6LUB.cif
  const url = `https://files.rcsb.org/download/${id}.${format}`

  return fetch(url).then(async (res) => {
    if (res.ok) {
      const blob = await res.blob()
      const file = new File([blob], `${id}.${format}`)
      return file
    } else {
      throw new Error(`Failed to fetch file: ${res.statusText}`)
    }
  })
}

async function loadFromMinkysPick(
  category: string,
  detail: string,
): Promise<File> {
  const url = `/media/VDE/minky/${category}/${detail}.pdb`
  return fetch(url).then(async (res) => {
    if (res.ok) {
      const blob = await res.blob()
      const file = new File([blob], `${detail}.pdb`, {
        // TODO set the correct MIME type based on the format
        type: 'chemical/x-pdb',
      })
      return file
    } else {
      throw new Error(`Failed to fetch file: ${res.statusText}`)
    }
  })
}

export { loadFile, loadFromVgwPrivateUrl, loadFromRCSB, loadFromMinkysPick }
