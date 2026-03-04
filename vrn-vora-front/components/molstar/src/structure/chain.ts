import { MolScriptBuilder as MS } from 'molstar/lib/mol-script/language/builder'
import type { Model } from '../types'

export function getChainEntries(model: Model) {
  return model
    .data!.properties.structAsymMap.keys()
    .toArray()
    .sort((a, b) => a.localeCompare(b))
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
  // We build chain entries from label_asym_id, so match by label_asym_id only.
  // Using auth_asym_id here can over-select multiple chains on large mmCIF files.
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
