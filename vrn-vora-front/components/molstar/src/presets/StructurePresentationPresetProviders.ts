import { StructureRepresentationPresetProvider } from 'molstar/lib/mol-plugin-state/builder/structure/representation-preset'
import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'
import type { PluginContext } from 'molstar/lib/mol-plugin/context'
import { StateObjectRef } from 'molstar/lib/mol-state'
import { proteinWithChain } from '../kinds/protein/query'
import { nucleicWithChain } from '../kinds/nucleic/query'
import { ligandWithChain } from '../kinds/ligand/query'
import { lipidWithChain } from '../kinds/lipid/query'
import { ionWithChain } from '../kinds/ion/query'
import { waterWithChain } from '../kinds/water/query'
import { getChainEntries } from '../kinds/chain'
import { proteinDefaultRepr } from '../kinds/protein/representation'
import { nucleicDefaultRepr } from '../kinds/nucleic/representation'
import { ligandDefaultRepr } from '../kinds/ligand/representation'
import { lipidDefaultRepr } from '../kinds/lipid/representation'
import { ionDefaultRepr } from '../kinds/ion/representation'
import { waterDefaultRepr } from '../kinds/water/representation'

const BuiltInPresetGroupName = 'Voronoi'

const { CommonParams, reprBuilder, updateFocusRepr } =
  StructureRepresentationPresetProvider

const ChainQuery = {
  protein: proteinWithChain,
  nucleic: nucleicWithChain,
  ligand: ligandWithChain,
  lipid: lipidWithChain,
  ion: ionWithChain,
  water: waterWithChain,
}

// 해당하는 내용이 없으면 undefined가 반환됨
function presetSelectionComponentWithChain(
  plugin: PluginContext,
  structure: StateObjectRef<PluginStateObject.Molecule.Structure>,
  chain: string,
  query: keyof typeof ChainQuery,
  params?: { label?: string; tags?: string[] },
) {
  return plugin.builders.structure.tryCreateComponentFromSelection(
    structure,
    ChainQuery[query](chain),
    `selection-${query}-with-chain-${chain}`,
    params,
  )
}

async function createComponentsPerKindAndChain(
  plugin: PluginContext,
  structure: StateObjectRef<PluginStateObject.Molecule.Structure>,
  chains: string[],
  type: keyof typeof ChainQuery,
) {
  return await Promise.all(
    chains.map(async (chain) => {
      const component = await presetSelectionComponentWithChain(
        plugin,
        structure,
        chain,
        type,
      )
      return component ? { chain, component } : null
    }),
  ).then((result) => result.filter((v) => v != null))
}

type Kind = {
  chain: string
  component: StateObjectRef<PluginStateObject.Molecule.Structure>
  representation: StateObjectRef<PluginStateObject.Molecule.Structure.Representation3D>
}

type Result = {
  chains: string[]
  protein: Kind[]
  nucleic: Kind[]
  ligand: Kind[]
  lipid: Kind[]
  ion: Kind[]
  water: Kind[]
}

export const VStructReprPresetProvider1 = StructureRepresentationPresetProvider<
  StructureRepresentationPresetProvider.CommonParams,
  Result & StructureRepresentationPresetProvider.Result
>({
  id: 'voronoi-preset-structure-representation-1',
  display: {
    name: 'Voronoi Preset',
    group: BuiltInPresetGroupName,
    description:
      'Shows protein as cartoon, nucleic as cartoon, ligands as Ball & Stick, ion as spacefill, and water as ball & Stick.',
  },
  params: () => CommonParams,
  async apply(ref, params, plugin) {
    const structureCell = StateObjectRef.resolveAndCheck(plugin.state.data, ref)
    // if (!structureCell) return {}
    if (!structureCell) throw new Error('Structure not found')

    const chains = getChainEntries(structureCell)

    const components = {
      protein: await createComponentsPerKindAndChain(
        plugin,
        structureCell,
        chains,
        'protein',
      ),
      nucleic: await createComponentsPerKindAndChain(
        plugin,
        structureCell,
        chains,
        'nucleic',
      ),
      ligand: await createComponentsPerKindAndChain(
        plugin,
        structureCell,
        chains,
        'ligand',
      ),
      lipid: await createComponentsPerKindAndChain(
        plugin,
        structureCell,
        chains,
        'lipid',
      ),
      ion: await createComponentsPerKindAndChain(
        plugin,
        structureCell,
        chains,
        'ion',
      ),
      water: await createComponentsPerKindAndChain(
        plugin,
        structureCell,
        chains,
        'water',
      ),
    } as const

    const structure = structureCell.obj!.data

    const reprBuilderReturn = reprBuilder(plugin, params, structure)
    const { update, builder } = reprBuilderReturn

    const result = {
      chains,
      protein: components.protein.map(({ chain, component }) => {
        const representation = builder.buildRepresentation(
          update,
          component,
          proteinDefaultRepr(reprBuilderReturn),
          { tag: 'protein' },
        )

        return {
          chain,
          component,
          representation,
        }
      }),
      nucleic: components.nucleic.map(({ chain, component }) => {
        const representation = builder.buildRepresentation(
          update,
          component,
          nucleicDefaultRepr(reprBuilderReturn),
          { tag: 'nucleic' },
        )

        return {
          chain,
          component,
          representation,
        }
      }),
      ligand: components.ligand.map(({ chain, component }) => {
        const representation = builder.buildRepresentation(
          update,
          component,
          ligandDefaultRepr(reprBuilderReturn),
          { tag: 'ligand' },
        )

        return {
          chain,
          component,
          representation,
        }
      }),
      lipid: components.lipid.map(({ chain, component }) => {
        const representation = builder.buildRepresentation(
          update,
          component,
          lipidDefaultRepr(reprBuilderReturn),
          { tag: 'lipid' },
        )

        return {
          chain,
          component,
          representation,
        }
      }),
      ion: components.ion.map(({ chain, component }) => {
        const representation = builder.buildRepresentation(
          update,
          component,
          ionDefaultRepr(reprBuilderReturn),
          { tag: 'ion' },
        )

        return {
          chain,
          component,
          representation,
        }
      }),
      water: components.water.map(({ chain, component }) => {
        const representation = builder.buildRepresentation(
          update,
          component,
          waterDefaultRepr(reprBuilderReturn),
          { tag: 'water' },
        )

        return {
          chain,
          component,
          representation,
        }
      }),
    }

    await update.commit({ revertOnError: false })
    await updateFocusRepr(
      plugin,
      structure,
      params.theme?.focus?.name,
      params.theme?.focus?.params,
    )

    return result
  },
})
