import { PluginCommands } from 'molstar/lib/mol-plugin/commands'
import type { VoraMolstar } from '../VoraMolstar'
import { Vec3 } from 'molstar/lib/mol-math/linear-algebra'
import type { Camera } from 'molstar/lib/mol-canvas3d/camera'
import type { Structure } from 'molstar/lib/mol-model/structure'
import type { PluginState } from 'molstar/lib/mol-plugin/state'

export class VoraCameraManager {
  readonly wrapper: VoraMolstar

  get #plugin() {
    return this.wrapper.plugin
  }

  constructor(wrapper: VoraMolstar) {
    this.wrapper = wrapper
  }

  //#region Totally Set Camera
  reset(durationMs?: number) {
    this.#plugin.commands.dispatch(PluginCommands.Camera.Reset, {
      durationMs,
    })
  }
  setSnapshot(snapshot: Partial<Camera.Snapshot>, durationMs?: number) {
    this.#plugin.commands.dispatch(PluginCommands.Camera.SetSnapshot, {
      snapshot,
      durationMs,
    })
  }
  //#endregion

  //#region Set Axes
  orientAxes(structures?: Structure[], durationMs?: number) {
    this.#plugin.commands.dispatch(PluginCommands.Camera.OrientAxes, {
      structures,
      durationMs,
    })
  }
  resetAxes(durationMs?: number) {
    this.#plugin.commands.dispatch(PluginCommands.Camera.ResetAxes, {
      durationMs,
    })
  }
  //#endregion

  //#region Focus
  focusObject(
    targets?: PluginState.SnapshotFocusTargetInfo[],
    direction?: [x: number, y: number, z: number],
    up?: [x: number, y: number, z: number],
    durationMs?: number,
  ) {
    this.#plugin.commands.dispatch(PluginCommands.Camera.FocusObject, {
      targets,
      direction: direction ? Vec3.create(...direction) : undefined,
      up: up ? Vec3.create(...up) : undefined,
      durationMs,
    })
  }
  focus(
    center: [x: number, y: number, z: number],
    radius: number = 50,
    durationMs?: number,
  ) {
    this.#plugin.commands.dispatch(PluginCommands.Camera.Focus, {
      center: Vec3.create(...center),
      radius,
      durationMs,
    })
  }
  //#endregion
}
