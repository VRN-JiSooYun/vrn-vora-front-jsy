export function getFileExtension(file: File): string {
  const parts = file.name.split('.')
  return parts.length < 2 ? '' : parts.at(-1)!.toLowerCase()
}
