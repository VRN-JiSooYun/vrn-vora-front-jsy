type LoadFileOptions = {
  multiple?: boolean
  accept?: string
}

async function loadFile(options: LoadFileOptions = {}): Promise<File[]> {
  const fileInput = document.createElement('input')
  fileInput.type = 'file'
  fileInput.multiple = options.multiple ?? true
  fileInput.accept = options.accept ?? '.cif,.pdb,.sdf'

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
