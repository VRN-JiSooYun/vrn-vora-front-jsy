import type { StateObjectCell } from 'molstar/lib/mol-state'
import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'

import { MolScriptBuilder as MS } from 'molstar/lib/mol-script/language/builder'

export function getChainEntries(
  structure: StateObjectCell<PluginStateObject.Molecule.Structure>,
) {
  const chains =
    structure.obj!.data.model.atomicHierarchy.chains.label_asym_id.toArray()

  if (Array.isArray(chains) === false) {
    console.error(
      'Expected chains to be an array, but got: ' + typeof chains,
      chains,
    )
    throw new Error('label_asym_id.toArray() did not return an array')
  }

  return new Set(chains as string[]).values().toArray().sort()

  /**
   * `structure.obj!.data.model.atomicHierarchy.chains.auth_asym_id`
   *
   * An alternative identifier for atomsite.
   * label_asym_id that may be provided by an author in order to match the identification used in the publication
   * that describes the structure.
   */

  /**
   * `structure.obj?.data.model.atomicHierarchy.chains.label_asym_id`
   *
   * A component of the identifier for this atom site.
   * For mmCIF files, this points to struct_asym.id in the STRUCT_ASYM category.
   */

  /**
   * `structure.obj?.data.model.atomicHierarchy.chains.label_entity_id`
   *
   * For mmCIF files, this points to _entity.id in the ENTITY category.
   */
}

export function specificChain(chain: string) {
  return MS.core.rel.eq([
    MS.struct.atomProperty.macromolecular.auth_asym_id(),
    chain,
  ])
}
