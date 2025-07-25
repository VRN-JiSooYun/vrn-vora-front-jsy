import { StructureRepresentationPresetProvider } from 'molstar/lib/mol-plugin-state/builder/structure/representation-preset'
import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'
import type { StateObjectRef, StateObjectSelector } from 'molstar/lib/mol-state'

export type ReprBuilderReturn = ReturnType<
  typeof StructureRepresentationPresetProvider.reprBuilder
>

export type Data = StateObjectSelector<PluginStateObject.Data.String>
export type Trajectory =
  StateObjectSelector<PluginStateObject.Molecule.Trajectory>
export type Model = StateObjectSelector<PluginStateObject.Molecule.Model>
export type Structure =
  StateObjectSelector<PluginStateObject.Molecule.Structure>

export type Component =
  StateObjectSelector<PluginStateObject.Molecule.Structure>
export type Representation =
  StateObjectRef<PluginStateObject.Molecule.Structure.Representation3D>

export type RenderingQuality =
  | 'auto'
  | 'medium'
  | 'high'
  | 'low'
  | 'custom'
  | 'highest'
  | 'higher'
  | 'lower'
  | 'lowest'
export type SupportedStructureFormat = 'cif' | 'pdb'
export type SupportedStructureChemicalFormat = 'mmcif' | 'pdb'
