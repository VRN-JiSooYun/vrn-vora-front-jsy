import type { StructureInteractions } from 'molstar/lib/extensions/interactions/model'

export function isStructureInteractions(
  x: unknown,
): x is StructureInteractions {
  return (
    x != null &&
    typeof x === 'object' &&
    (x as { kind?: string }).kind === 'structure-interactions'
  )
}
