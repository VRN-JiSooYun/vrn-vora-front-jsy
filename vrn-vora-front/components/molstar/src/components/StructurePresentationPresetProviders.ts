import {
  presetStaticComponent,
  presetSelectionComponent,
  StructureRepresentationPresetProvider,
} from 'molstar/lib/mol-plugin-state/builder/structure/representation-preset'
import type { StaticStructureComponentType } from 'molstar/lib/mol-plugin-state/helpers/structure-component'
import { StructureSelectionQueries as Q } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'
import type { PluginContext } from 'molstar/lib/mol-plugin/context'
import { StateObjectRef } from 'molstar/lib/mol-state'

const BuiltInPresetGroupName = 'Voronoi'

const { CommonParams, reprBuilder, updateFocusRepr } =
  StructureRepresentationPresetProvider

function getChainEntries() {
  // TODO
}

function presetStaticComponentWithChain(
  plugin: PluginContext,
  structure: StateObjectRef<PluginStateObject.Molecule.Structure>,
  chain: string,
  type: StaticStructureComponentType,
  params?: { label?: string; tags?: string[] },
) {
  // TODO
  return plugin.builders.structure.tryCreateComponentStatic(
    structure,
    type,
    params,
  )
}

function presetSelectionComponentWithChain(
  plugin: PluginContext,
  structure: StateObjectRef<PluginStateObject.Molecule.Structure>,
  chain: string,
  query: keyof typeof Q,
  params?: { label?: string; tags?: string[] },
) {
  return plugin.builders.structure.tryCreateComponentFromSelection(
    structure,
    Q[query],
    `selection-${query}`,
    params,
  )
}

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

    const components = {
      //#region presetSelectionComponent
      protein: await presetSelectionComponent(plugin, structureCell, 'protein'),
      nucleic: await presetSelectionComponent(plugin, structureCell, 'nucleic'),
      //#endregion

      //#region presetStaticComponent
      ligand: await presetStaticComponent(plugin, structureCell, 'ligand'),
      lipid: await presetStaticComponent(plugin, structureCell, 'lipid'),
      ion: await presetStaticComponent(plugin, structureCell, 'ion'),
      water: await presetStaticComponent(plugin, structureCell, 'water'),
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

    return { components, representations }
  },
})
