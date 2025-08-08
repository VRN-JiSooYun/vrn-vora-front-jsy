import type { VoraMolstar } from '../VoraMolstar'
import { Vec3 } from 'molstar/lib/mol-math/linear-algebra'

// src/mol-plugin/behavior/static/camera.ts
// src/mol-plugin-state/manager/camera.ts

export class VoraCameraManager {
  readonly vm: VoraMolstar

  get #plugin() {
    return this.vm.plugin
  }

  constructor(vm: VoraMolstar) {
    this.vm = vm
  }

  readonly focusRenderObjects =
    this.#plugin.managers.camera.focusRenderObjects.bind(
      this.#plugin.managers.camera,
    )

  readonly focusLoci = this.#plugin.managers.camera.focusLoci.bind(
    this.#plugin.managers.camera,
  )

  readonly focusSpheres = this.#plugin.managers.camera.focusSpheres.bind(
    this.#plugin.managers.camera,
  )

  readonly focusSphere = this.#plugin.managers.camera.focusSphere.bind(
    this.#plugin.managers.camera,
  )

  focus(params: { center: Vec3; radius: number; durationMs?: number }) {
    this.focusSphere(
      { center: params.center, radius: params.radius },
      { durationMs: params.durationMs },
    )
  }

  readonly focusObject = this.#plugin.managers.camera.focusObject.bind(
    this.#plugin.managers.camera,
  )

  readonly orientAxes = this.#plugin.managers.camera.orientAxes.bind(
    this.#plugin.managers.camera,
  )

  readonly resetAxes = this.#plugin.managers.camera.resetAxes.bind(
    this.#plugin.managers.camera,
  )

  readonly reset = this.#plugin.managers.camera.reset.bind(
    this.#plugin.managers.camera,
  )

  readonly setSnapshot = this.#plugin.managers.camera.setSnapshot.bind(
    this.#plugin.managers.camera,
  )
}
