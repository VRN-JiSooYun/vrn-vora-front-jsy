class VGWClient {
  getMinkysPickUrl(category: string, detail: string) {
    return `/media/VDE/minky/${category}/${detail}.pdb`
  }
}

const vgwClient = new VGWClient()

export { vgwClient }
