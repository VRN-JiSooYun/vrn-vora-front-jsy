import {
  presetSelectionComponent,
  StructureRepresentationPresetProvider,
} from 'molstar/lib/mol-plugin-state/builder/structure/representation-preset'
import {
  StructureSelectionQueries as Q,
  StructureSelectionQuery,
} from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'
import type { PluginContext } from 'molstar/lib/mol-plugin/context'
import { StateObjectCell, StateObjectRef } from 'molstar/lib/mol-state'
import { PluginCommands } from 'molstar/lib/mol-plugin/commands'
import { proteinWithChain } from '../queries/protein'
import { ligandWithChain } from '../queries/ligand'

const BuiltInPresetGroupName = 'Voronoi'

const { CommonParams, reprBuilder, updateFocusRepr } =
  StructureRepresentationPresetProvider

function getChainEntries(
  plugin: PluginContext,
  structure: StateObjectCell<PluginStateObject.Molecule.Structure>,
) {
  const chains =
    structure.obj!.data.model.atomicHierarchy.chains.label_asym_id.toArray()

  if (Array.isArray(chains) === false) {
    console.error(
      'Expected chains to be an array, but got: ' + typeof chains,
      chains,
    )
    throw new Error('auth_asym_id.toArray() did not return an array')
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

const QC = {
  protein: proteinWithChain,
  ligand: ligandWithChain,
}

function presetSelectionComponentWithChain(
  plugin: PluginContext,
  structure: StateObjectRef<PluginStateObject.Molecule.Structure>,
  chain: string,
  query: keyof typeof QC,
  params?: { label?: string; tags?: string[] },
) {
  return plugin.builders.structure.tryCreateComponentFromSelection(
    structure,
    QC[query](chain),
    `selection-${query}`,
    params,
  )
}

type Component = ReturnType<typeof presetSelectionComponentWithChain>

export const One = StructureRepresentationPresetProvider({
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
    if (!structureCell) return {}

    const chains = getChainEntries(plugin, structureCell)
    // console.log('Chains:', chains)

    // const cb = await Promise.all(
    //   chains.map(async (chain) => {
    //     const component = await presetSelectionComponentWithChain(
    //       plugin,
    //       structureCell,
    //       chain,
    //       'protein',
    //     )
    //     return [chain, component] as const
    //   }),
    // )
    // const proteinComponents = new Map(cb)

    const components = {
      //#region presetSelectionComponent
      protein: await presetSelectionComponentWithChain(
        plugin,
        structureCell,
        'B',
        'protein',
      ),
      // protein: await presetSelectionComponent(plugin, structureCell, 'protein'),
      nucleic: await presetSelectionComponent(plugin, structureCell, 'nucleic'),
      //#endregion

      //#region presetStaticComponent
      // ligand: await presetSelectionComponent(plugin, structureCell, 'ligand'),
      ligand: await presetSelectionComponentWithChain(
        plugin,
        structureCell,
        'B',
        'ligand',
      ),
      lipid: await presetSelectionComponent(plugin, structureCell, 'lipid'),
      ion: await presetSelectionComponent(plugin, structureCell, 'ion'),
      water: await presetSelectionComponent(plugin, structureCell, 'water'),
      //#endregion
    }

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

    const representations = {
      protein: builder.buildRepresentation(
        update,
        components.protein,
        {
          type: 'cartoon',
          typeParams,
          color: symmetryColor,
          colorParams: symmetryColorParams,
        },
        { tag: 'protein' },
      ),
      nucleic: builder.buildRepresentation(
        update,
        components.nucleic,
        {
          type: 'cartoon',
          typeParams: { ...typeParams },
          color: symmetryColor,
          colorParams: symmetryColorParams,
        },
        { tag: 'nucleic' },
      ),
      ligand: builder.buildRepresentation(
        update,
        components.ligand,
        {
          type: 'ball-and-stick',
          typeParams,
          color,
          colorParams: ballAndStickColor,
        },
        { tag: 'ligand' },
      ),
      ion: builder.buildRepresentation(
        update,
        components.ion,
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
      water: builder.buildRepresentation(
        update,
        components.water,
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
    }

    await update.commit({ revertOnError: false })
    await updateFocusRepr(
      plugin,
      structure,
      params.theme?.focus?.name,
      params.theme?.focus?.params,
    )

    return { chains, components, representations }
  },
})
