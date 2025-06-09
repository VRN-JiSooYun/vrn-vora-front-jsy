async function loadFile(): Promise<File[]> {
  const fileInput = document.createElement('input')
  fileInput.type = 'file'
  fileInput.multiple = true // Allow multiple file selection
  fileInput.accept = '.cif,.pdb,.json,.txt' // Accept CIF, PDB, JSON, and TXT files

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

async function loadFromRCSB(): Promise<File> {
  // TODO input for PDB ID
  const pdbId = '6lub' // Example PDB ID for the file to be fetched
  const format = 'pdb' // Example format, can be 'cif', 'pdb', etc.

  const url = `https://files.rcsb.org/download/${pdbId}.${format}`
  // https://files.rcsb.org/download/6LUB.pdb
  return fetch(url).then(async (res) => {
    if (res.ok) {
      const blob = await res.blob()
      const file = new File([blob], `${pdbId}.${format}`, {
        // TODO set the correct MIME type based on the format
        type: 'chemical/x-pdb',
      })
      return file
    } else {
      throw new Error(`Failed to fetch file: ${res.statusText}`)
    }
  })
}

async function loadFromMinkysPick(
  category = 'braf',
  detail = '3C4C_A_PLX4720',
): Promise<File> {
  // TODO input for category and details

  // const category = 'braf'
  // const detail = '3C4C_A_PLX4720'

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

export { loadFile, loadFromRCSB, loadFromMinkysPick }
