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

function loadFromRCSB(id: string, format = 'cif'): string {
  // https://files.rcsb.org/download/6LUB.cif
  return `https://files.rcsb.org/download/${id}.${format}`
}

function loadFromMinkysPick(category: string, detail: string): string {
  return `/media/VDE/minky/${category}/${detail}.pdb`
}

export { loadFile, loadFromRCSB, loadFromMinkysPick }
