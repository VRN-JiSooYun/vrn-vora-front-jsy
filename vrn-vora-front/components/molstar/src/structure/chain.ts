import { MolScriptBuilder as MS } from 'molstar/lib/mol-script/language/builder'
import type { Model } from '../types'

export function getChainEntries(model: Model) {
  const chains = model
    .data!.properties.structAsymMap.values()
    .map((v) => v.auth_id)
    .toArray()

  return new Set(chains).values().toArray().sort()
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
    MS.struct.atomProperty.macromolecular.auth_asym_id(),
    chain,
  ])
}
