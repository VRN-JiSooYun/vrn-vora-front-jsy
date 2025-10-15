async function loadFile(): Promise<File[]> {
  const fileInput = document.createElement('input')
  fileInput.type = 'file'
  fileInput.multiple = true // Allow multiple file selection
  fileInput.accept = '.cif,.pdb,.sdf' // Accept CIF, PDB, and SDF files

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

export { loadFile }
