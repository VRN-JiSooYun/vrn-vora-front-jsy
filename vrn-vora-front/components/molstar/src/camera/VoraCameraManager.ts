import type { CameraManager } from 'molstar/lib/mol-plugin-state/manager/camera'
import type { VoraMolstar } from '../VoraMolstar'
import type { Structure } from '../types'
import { Vec3 } from 'molstar/lib/mol-math/linear-algebra'
import { StructureElement } from 'molstar/lib/mol-model/structure'
import { BehaviorSubject } from 'rxjs'
import type { StateBuilder } from 'molstar/lib/mol-state'

// src/mol-plugin/behavior/static/camera.ts
// src/mol-plugin-state/manager/camera.ts

export class VoraCameraManager {
  readonly vm: VoraMolstar

  readonly autofitEnabled = new BehaviorSubject(false)

  get #plugin() {
    return this.vm.plugin
  }

  constructor(vm: VoraMolstar) {
    this.vm = vm
  }

  center(structure: Structure) {
    const loci = StructureElement.Loci.all(structure.data!)
    const center = StructureElement.Loci.getBoundary(loci).sphere.center

    this.#plugin.canvas3d?.camera.center(center, 200)
  }

  focusRenderObjects(
    ...params: Parameters<CameraManager['focusRenderObjects']>
  ) {
    this.#plugin.managers.camera.focusRenderObjects(...params)
  }

  focusLoci(...params: Parameters<CameraManager['focusLoci']>) {
    this.#plugin.managers.camera.focusLoci(...params)
  }

  focusSpheres(...params: Parameters<CameraManager['focusSpheres']>) {
    this.#plugin.managers.camera.focusSpheres(...params)
  }
  focusSphere(...params: Parameters<CameraManager['focusSphere']>) {
    this.#plugin.managers.camera.focusSphere(...params)
  }

  focus(params: { center: Vec3; radius: number; durationMs?: number }) {
    this.focusSphere(
      { center: params.center, radius: params.radius },
      { durationMs: params.durationMs },
    )
  }

  focusObject(...params: Parameters<CameraManager['focusObject']>) {
    this.#plugin.managers.camera.focusObject(...params)
  }

  orientAxes(...params: Parameters<CameraManager['orientAxes']>) {
    this.#plugin.managers.camera.orientAxes(...params)
  }

  resetAxes(...params: Parameters<CameraManager['resetAxes']>) {
    this.#plugin.managers.camera.resetAxes(...params)
  }

  reset(...params: Parameters<CameraManager['reset']>) {
    this.#plugin.managers.camera.reset(...params)
  }

  setSnapshot(
    ...params: Parameters<CameraManager['setSnapshot']>
  ): ReturnType<CameraManager['setSnapshot']> {
    return this.#plugin.managers.camera.setSnapshot(...params)
  }

  async updateOnPaused<T>(
    makeUpdate: (update: StateBuilder.Root) => T,
    callbackAfterCommit?: Function,
  ) {
    const canvas3d = this.#plugin.canvas3d
    if (!canvas3d) return

    canvas3d.pause(true)
    canvas3d.setProps({ camera: { manualReset: true } })

    const update = this.#plugin.state.data.build()
    const result = await makeUpdate(update)

    await update.commit()
    callbackAfterCommit?.()

    canvas3d.resume()
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        canvas3d.setProps({ camera: { manualReset: false } })
      })
    })

    return result
  }
}
