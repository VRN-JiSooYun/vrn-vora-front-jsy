import { StructureRepresentationPresetProvider } from 'molstar/lib/mol-plugin-state/builder/structure/representation-preset'
import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'
import type { PluginContext } from 'molstar/lib/mol-plugin/context'
import { StateObjectRef } from 'molstar/lib/mol-state'
import { proteinWithChain } from '../queries/protein'
import { ligandWithChain } from '../queries/ligand'
import { nucleicWithChain } from '../queries/nucleic'
import { lipidWithChain } from '../queries/lipid'
import { ionWithChain } from '../queries/ion'
import { waterWithChain } from '../queries/water'
import { getChainEntries } from '../queries/chain'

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

async function createComponentsPerTypeAndChain(
  plugin: PluginContext,
  structure: StateObjectRef<PluginStateObject.Molecule.Structure>,
  chains: string[],
  type: keyof typeof ChainQuery,
) {
  return await Promise.all(
    chains.map((chain) =>
      presetSelectionComponentWithChain(plugin, structure, chain, type),
    ),
  ).then((components) => components.filter((c) => c != null))
}

export const VStructReprPresetProvider1 = StructureRepresentationPresetProvider(
  {
    id: 'voronoi-preset-structure-representation-1',
    display: {
      name: 'Voronoi Preset',
      group: BuiltInPresetGroupName,
      description:
        'Shows protein as cartoon, nucleic as cartoon, ligands as Ball & Stick, ion as spacefill, and water as ball & Stick.',
    },
    params: () => CommonParams,
    async apply(ref, params, plugin) {
      const structureCell = StateObjectRef.resolveAndCheck(
        plugin.state.data,
        ref,
      )
      if (!structureCell) return {}

      const chains = getChainEntries(structureCell)

      const comps = {
        protein: await createComponentsPerTypeAndChain(
          plugin,
          structureCell,
          chains,
          'protein',
        ),
        nucleic: await createComponentsPerTypeAndChain(
          plugin,
          structureCell,
          chains,
          'nucleic',
        ),
        ligand: await createComponentsPerTypeAndChain(
          plugin,
          structureCell,
          chains,
          'ligand',
        ),
        lipid: await createComponentsPerTypeAndChain(
          plugin,
          structureCell,
          chains,
          'lipid',
        ),
        ion: await createComponentsPerTypeAndChain(
          plugin,
          structureCell,
          chains,
          'ion',
        ),
        water: await createComponentsPerTypeAndChain(
          plugin,
          structureCell,
          chains,
          'water',
        ),
      } as const

      const structure = structureCell.obj!.data

      const {
        update,
        builder,
        typeParams,
        color,
        symmetryColor,
        symmetryColorParams,
        globalColorParams,
        ballAndStickColor,
      } = reprBuilder(plugin, params, structure)

      const reprs = {
        protein: comps.protein.map((protein) =>
          builder.buildRepresentation(
            update,
            protein,
            {
              type: 'cartoon',
              typeParams,
              color: symmetryColor,
              colorParams: symmetryColorParams,
            },
            { tag: 'protein' },
          ),
        ),
        nucleic: comps.nucleic.map((nucleic) =>
          builder.buildRepresentation(
            update,
            nucleic,
            {
              type: 'cartoon',
              typeParams: { ...typeParams },
              color: symmetryColor,
              colorParams: symmetryColorParams,
            },
            { tag: 'nucleic' },
          ),
        ),
        ligand: comps.ligand.map((ligand) =>
          builder.buildRepresentation(
            update,
            ligand,
            {
              type: 'ball-and-stick',
              typeParams,
              color,
              colorParams: ballAndStickColor,
            },
            { tag: 'ligand' },
          ),
        ),
        ion: comps.ion.map((ion) =>
          builder.buildRepresentation(
            update,
            ion,
            {
              type: 'spacefill',
              typeParams,
              color,
              colorParams: {
                carbonColor: { name: 'element-symbol', params: {} },
                ...globalColorParams,
              },
            },
            { tag: 'ion' },
          ),
        ),
        water: comps.water.map((water) =>
          builder.buildRepresentation(
            update,
            water,
            {
              type: 'ball-and-stick',
              typeParams: {
                ...typeParams,
                alpha: 1,
              },
              color,
              colorParams: {
                carbonColor: { name: 'element-symbol', params: {} },
                ...globalColorParams,
              },
            },
            { tag: 'water' },
          ),
        ),
      }

      await update.commit({ revertOnError: false })
      await updateFocusRepr(
        plugin,
        structure,
        params.theme?.focus?.name,
        params.theme?.focus?.params,
      )

      return {
        // chains,
        // components: comps,
        // representations: reprs,
      }
    },
  },
)
