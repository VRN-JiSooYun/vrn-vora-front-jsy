import type { PluginContext } from 'molstar/lib/mol-plugin/context'
import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'
import { TrajectoryHierarchyPresetProvider } from 'molstar/lib/mol-plugin-state/builder/structure/hierarchy-preset'
import { ParamDefinition as PD } from 'molstar/lib/mol-util/param-definition'
import {
  PresetStructureRepresentations,
  StructureRepresentationPresetProvider,
} from 'molstar/lib/mol-plugin-state/builder/structure/representation-preset'
import { StateTransformer } from 'molstar/lib/mol-state'
import { PluginConfig } from 'molstar/lib/mol-plugin/config'
import { StateTransforms } from 'molstar/lib/mol-plugin-state/transforms'
import { type VStructReprPresetProvider1 } from './StructurePresentationPresetProviders'

const CommonParams = TrajectoryHierarchyPresetProvider.CommonParams

const DefaultParams = (
  a: PluginStateObject.Molecule.Trajectory | undefined,
  plugin: PluginContext,
) => ({
  model: PD.Optional(
    PD.Group(
      StateTransformer.getParamDefinition(
        StateTransforms.Model.ModelFromTrajectory,
        a,
        plugin,
      ),
    ),
  ),
  representationPresetParams: PD.Optional(
    PD.Group(StructureRepresentationPresetProvider.CommonParams),
  ),
  ...CommonParams(a, plugin),
})

// mol-plugin-state/builder/structure/hierarchy-preset.ts#L45
export const VTrajHierPresetProvider1 = TrajectoryHierarchyPresetProvider({
  id: 'voronoi-preset-trajectory-1',
  display: {
    name: 'Default',
    group: 'Preset',
    description: 'Shows the first model always, not the first assembly.',
  },
  isApplicable: (o) => {
    return true
  },
  params: DefaultParams,
  async apply(trajectory, params, plugin) {
    const builder = plugin.builders.structure

    const model = await builder.createModel(trajectory, params.model)
    const modelProperties = await builder.insertModelProperties(
      model,
      params.modelProperties,
    )

    const structure = await builder.createStructure(
      modelProperties || model,
      { name: 'model', params: {} },
      // IMPORTANT: use 'model' to all assembly shown
      // mol-plugin-state/transforms/model.ts#L616
    )

    const structureProperties = await builder.insertStructureProperties(
      structure,
      params.structureProperties,
    )

    const representationPreset =
      params.representationPreset ||
      plugin.config.get(PluginConfig.Structure.DefaultRepresentationPreset) ||
      PresetStructureRepresentations.auto.id

    const quality:
      | 'auto'
      | 'medium'
      | 'high'
      | 'low'
      | 'custom'
      | 'highest'
      | 'higher'
      | 'lower'
      | 'lowest' = 'highest'

    const { chains, protein, nucleic, ligand, lipid, ion, water } =
      await (plugin.builders.structure.representation.applyPreset(
        structureProperties,
        representationPreset,
        { ...params.representationPresetParams, quality },
        // IMPORTANT: `quality` field is used to set the quality of the representation
      ) as ReturnType<(typeof VStructReprPresetProvider1)['apply']>)

    return {
      model,
      modelProperties,
      structure,
      structureProperties,
      chains,
      protein,
      nucleic,
      ligand,
      lipid,
      ion,
      water,
    }
  },
})
