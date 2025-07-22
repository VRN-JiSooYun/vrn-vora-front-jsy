export function getLastSegment(url: string) {
  return url.split('/').pop()!
}

export function getNameFromUrl(url: string): string {
  const lastSegment = getLastSegment(url)
  const parts = lastSegment.split('.')
  return parts.length < 2 ? lastSegment : parts.slice(0, -1).join('.')
}

export function getExtensionFromUrl(url: string): string {
  const lastSegment = getLastSegment(url)
  const parts = lastSegment.split('.')
  return parts.length < 2 ? '' : parts.at(-1)!.toLowerCase()
}
