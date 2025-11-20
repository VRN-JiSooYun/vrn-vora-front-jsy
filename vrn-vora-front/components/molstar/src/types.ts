import type { ElementIndex } from 'molstar/lib/mol-model/structure'
import type { PluginStateObject } from 'molstar/lib/mol-plugin-state/objects'
import type { StateObjectSelector } from 'molstar/lib/mol-state'

export type Data = StateObjectSelector<PluginStateObject.Data.String>
export type Trajectory =
  StateObjectSelector<PluginStateObject.Molecule.Trajectory>
export type Model = StateObjectSelector<PluginStateObject.Molecule.Model>
export type Structure =
  StateObjectSelector<PluginStateObject.Molecule.Structure>

export type Component =
  StateObjectSelector<PluginStateObject.Molecule.Structure>
export type Representation =
  StateObjectSelector<PluginStateObject.Molecule.Structure.Representation3D>

export type Chain = {
  labelAsymId: string
  authAsymId: string
  entityId: string
  asymId: string
}

export type Residue = {
  /**
   * molstar residueIndex, 0-based index
   */
  index: number
  /**
   * @example 'A'
   */
  chain: string
  /**
   * @example 696
   */
  authSeqId: number
  /**
   * @example 3
   */
  labelSeqId: number
  /**
   * @example 'GLY'
   */
  labelCompId: string
  elements: Element[]
}

export type Element = {
  /**
   * molstar elementIndex, 0-based index
   */
  index: ElementIndex
  /**
   * @example 'N'
   */
  labelAtomId: string
}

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
