export function getFileExtension(file: File): string {
  const parts = file.name.split('.')
  return parts.length < 2 ? '' : parts.at(-1)!.toLowerCase()
}
export function getFileBasename(file: File): string {
  const parts = file.name.split('.')
  return parts.length < 2 ? file.name : parts.slice(0, -1).join('.')
}
