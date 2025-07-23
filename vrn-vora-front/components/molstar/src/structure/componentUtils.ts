import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'
import type { PluginContext } from 'molstar/lib/mol-plugin/context'
import type { StructureSelectionQuery } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import type { StateObjectRef } from 'molstar/lib/mol-state'

export async function createChainComponentPairs(
  plugin: PluginContext,
  structure: StateObjectRef<PluginStateObject.Molecule.Structure>,
  chainQuery: (chain: string) => StructureSelectionQuery,
  chains: string[],
) {
  return await Promise.all(
    chains.map(async (chain) => {
      const query = chainQuery(chain)
      const component =
        await plugin.builders.structure.tryCreateComponentFromSelection(
          structure,
          query,
          query.label,
          undefined, // params
        )
      return component ? { chain, component } : null
    }),
  ).then((result) => result.filter((v) => v != null))
}
