import { MolScriptBuilder as MS } from 'molstar/lib/mol-script/language/builder'
import {
  StructureElement,
  StructureProperties,
  type ElementIndex,
} from 'molstar/lib/mol-model/structure'
import type { Structure } from '../types'

function normalizeChainId(chainId: string | undefined | null) {
  const normalized = chainId?.trim()
  if (
    normalized == null ||
    normalized.length === 0 ||
    normalized === '.' ||
    normalized === '?'
  ) {
    return undefined
  }
  return normalized
}

export function getChainEntries(structure: Structure) {
  const data = structure.data
  if (data == null) return []

  const loc = StructureElement.Location.create(data)

  const entries = new Set<string>()
  for (let unitIdx = 0; unitIdx < data.units.length; unitIdx += 1) {
    const unit = data.units[unitIdx]!
    for (
      let elementIdx = 0;
      elementIdx < unit.elements.length;
      elementIdx += 1
    ) {
      const element = unit.elements[elementIdx]!
      loc.unit = unit
      loc.element = element as ElementIndex

      const authAsymId = normalizeChainId(
        StructureProperties.chain.auth_asym_id(loc),
      )
      const labelAsymId = normalizeChainId(
        StructureProperties.chain.label_asym_id(loc),
      )
      const chainId = labelAsymId ?? authAsymId
      if (chainId == null) continue
      entries.add(chainId)
    }
  }

  return Array.from(entries).sort((a, b) => a.localeCompare(b))
}
// export function getChainEntries(model: Model): Chain[] {
//   return model
//     .data!.properties.structAsymMap.entries()
//     .map(([label_asym_id, { auth_id, entity_id, id }]) => ({
//       labelAsymId: label_asym_id,
//       authAsymId: auth_id,
//       entityId: entity_id,
//       asymId: id,
//     }))
//     .toArray()
//     .sort((a, b) => a.authAsymId.localeCompare(b.authAsymId))
// }

export function specificChain(chain: string) {
  return MS.core.rel.eq([
    MS.struct.atomProperty.macromolecular.label_asym_id(),
    chain,
  ])
}

export function specificChains(chains: string[]) {
  const uniqChains = Array.from(new Set(chains))
  return MS.core.set.has([
    MS.set(...uniqChains),
    MS.struct.atomProperty.macromolecular.label_asym_id(),
  ])
}
