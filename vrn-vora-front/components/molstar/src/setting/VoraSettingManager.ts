import { Color } from 'molstar/lib/mol-util/color'
import { PluginCommands } from 'molstar/lib/mol-plugin/commands'
import { is_iOS } from 'molstar/lib/mol-util/browser'
import { PostprocessingParams } from 'molstar/lib/mol-canvas3d/passes/postprocessing'
import { ParamDefinition as PD } from 'molstar/lib/mol-util/param-definition'
import { BehaviorSubject } from 'rxjs'
import { VoraMolstar } from '../VoraMolstar'
import { VoraMolstarSpec } from '../VoraMolstarSpec'

export class VoraSettingManager {
  readonly vm: VoraMolstar

  get #plugin() {
    return this.vm.plugin
  }

  readonly backgroundColor = new BehaviorSubject<Color>(
    VoraMolstarSpec.canvas3d!.renderer!.backgroundColor!,
  )

  readonly cameraMode = new BehaviorSubject<'perspective' | 'orthographic'>(
    VoraMolstarSpec.canvas3d!.camera!.mode!,
  )

  readonly occlusion = new BehaviorSubject<'on' | 'off'>(
    VoraMolstarSpec.canvas3d!.postprocessing!.occlusion!.name,
  )

  readonly shadow = new BehaviorSubject<'on' | 'off'>(
    VoraMolstarSpec.canvas3d!.postprocessing!.shadow!.name,
  )

  readonly outline = new BehaviorSubject<'on' | 'off'>(
    VoraMolstarSpec.canvas3d!.postprocessing!.outline!.name,
  )

  readonly depthOfField = new BehaviorSubject<'on' | 'off'>(
    VoraMolstarSpec.canvas3d!.postprocessing!.dof!.name,
  )

  readonly cameraAxisVisible = new BehaviorSubject<'on' | 'off'>(
    VoraMolstarSpec.canvas3d!.camera!.helper!.axes!.name,
  )

  // chek VoraMolstarSpec.config
  readonly pixelScale = new BehaviorSubject<number>(1)

  constructor(vm: VoraMolstar) {
    this.vm = vm

    this.#plugin.events.canvas3d.settingsUpdated.subscribe(() => {
      this.backgroundColor.next(
        this.#plugin.canvas3d!.props.renderer.backgroundColor,
      )
      this.cameraMode.next(this.#plugin.canvas3d!.props.camera.mode)
      this.occlusion.next(
        this.#plugin.canvas3d!.props.postprocessing.occlusion.name,
      )
      this.shadow.next(this.#plugin.canvas3d!.props.postprocessing.shadow.name)
      this.outline.next(
        this.#plugin.canvas3d!.props.postprocessing.outline.name,
      )
      this.depthOfField.next(
        this.#plugin.canvas3d!.props.postprocessing.dof.name,
      )

      this.cameraAxisVisible.next(
        this.#plugin.canvas3d!.props.camera.helper.axes.name,
      )
    })

    this.#plugin.canvas3dInitialized.then(() => {
      this.#plugin.canvas3dContext!.changed!.subscribe(() => {
        this.pixelScale.next(this.#plugin.canvas3dContext!.props.pixelScale)
      })
    })
  }

  #changeBackgroundDispachted = NaN
  setBackgroundColor(hexStyleColorString: string) {
    const color = Color.fromHexStyle(hexStyleColorString)

    cancelAnimationFrame(this.#changeBackgroundDispachted)
    this.#changeBackgroundDispachted = requestAnimationFrame(() => {
      const plugin = this.vm.plugin
      plugin.commands.dispatch(PluginCommands.Canvas3D.SetSettings, {
        settings: {
          renderer: {
            ...plugin.canvas3d!.props.renderer,
            backgroundColor: color,
          },
        },
      })
      this.#changeBackgroundDispachted = NaN
    })
  }

  setCameraMode(mode: 'perspective' | 'orthographic') {
    this.#plugin.commands.dispatch(PluginCommands.Canvas3D.SetSettings, {
      settings: {
        camera: {
          ...this.#plugin.canvas3d!.props.camera,
          mode,
        },
      },
    })
  }

  setTrackballAnimate(type: false | 'rock' | 'spin') {
    const animate =
      type === 'spin'
        ? ({
            name: 'spin',
            params: {
              /**
               * @min -20
               * @max 20
               */
              speed: 0.3,
            },
          } as const)
        : type === 'rock'
          ? ({
              name: 'rock',
              params: {
                /**
                 * @min -5
                 * @max 5
                 */
                speed: 0.3,
                /**
                 * @min 0 (degree)
                 * @max 90 (degree)
                 */
                angle: 1,
              },
            } as const)
          : ({ name: 'off', params: {} } as const)

    this.#plugin.commands.dispatch(PluginCommands.Canvas3D.SetSettings, {
      settings: {
        trackball: {
          ...this.#plugin.canvas3d!.props.trackball,
          animate,
        },
      },
    })
  }

  setOcclusion(enable: boolean) {
    const occlusion = enable
      ? VoraMolstarSpec.canvas3d!.postprocessing!.occlusion!
      : ({ name: 'off', params: {} } as const)

    this.#plugin.commands.dispatch(PluginCommands.Canvas3D.SetSettings, {
      settings: {
        postprocessing: {
          ...this.#plugin.canvas3d!.props.postprocessing,
          occlusion,
        },
      },
    })
  }

  setShadow(enable: boolean) {
    const shadow = enable
      ? ({
          name: 'on',
          params: {
            steps: 1,
            maxDistance: 3,
            tolerance: 1,
          },
        } as const)
      : ({
          name: 'off',
          params: {},
        } as const)

    this.#plugin.commands.dispatch(PluginCommands.Canvas3D.SetSettings, {
      settings: {
        postprocessing: {
          ...this.#plugin.canvas3d!.props.postprocessing,
          shadow,
        },
      },
    })
  }

  setOutline(enable: boolean) {
    const outline = enable
      ? ({
          name: 'on',
          params: {
            scale: 1,
            threshold: 0.33,
            color: 0x000000,
            includeTransparent: true,
          },
        } as const)
      : ({
          name: 'off',
          params: {},
        } as const)

    this.#plugin.commands.dispatch(PluginCommands.Canvas3D.SetSettings, {
      settings: {
        postprocessing: {
          ...this.#plugin.canvas3d!.props.postprocessing,
          outline,
        },
      },
    })
  }

  setDepthOfField(enable: boolean) {
    const dof = enable
      ? ({
          name: 'on',
          params: {
            blurSize: 9,
            blurSpread: 1,
            inFocus: 0,
            PPM: 20,
            center: 'camera-target' as 'camera-target' | 'scene-center',
            mode: 'plane' as 'plane' | 'sphere',
          },
        } as const)
      : ({
          name: 'off',
          params: {},
        } as const)

    this.#plugin.commands.dispatch(PluginCommands.Canvas3D.SetSettings, {
      settings: {
        postprocessing: {
          ...this.#plugin.canvas3d!.props.postprocessing,
          dof,
        },
      },
    })
  }

  // maybe resetting?
  setClipping() {
    this.#plugin.commands.dispatch(PluginCommands.Canvas3D.SetSettings, {
      settings: {
        cameraClipping: {
          /**
           * clipping
           * changed by shift + scroll
           * @min 0
           * @max 99
           */
          radius: 0,
          /**
           * @default true
           */
          far: false,
          /**
           * @min 0.1
           * @max 100
           * @default 5
           */
          minNear: 0.1,
        },
      },
    })
  }

  setPixelScale(pixelScale: number) {
    this.#plugin.canvas3dContext!.setProps({
      /**
       * @min 0.1
       * @max 2
       * @step 0.05
       * @default 1
       */
      pixelScale,
      // pickScale,
      // resolutionMode,
      // transparency,
    })
  }

  /**
   * @param pickScale The resolution scale of the render target (texture) used internally during picking rendering.
   */
  setPickScale(pickScale: number) {
    this.#plugin.canvas3dContext!.setProps({
      /**
       * @min 0.1
       * @max 1
       * @step 0.05
       * @default 0.25
       */
      // pixelScale,
      pickScale,
      // resolutionMode,
      // transparency,
    })
  }

  /**
   * Selects the transparency rendering method.
   *
   * DPOIT (Depth Peeling OIT)
   * provides high‑accuracy order‑independent transparency by peeling multiple depth layers
   * but is significantly more expensive.
   *
   * WBOIT (Weighted Blended OIT)
   * offers fast, single‑pass approximate transparency
   * suitable for real‑time rendering, though with lower accuracy in complex overlaps.
   */
  setTransparencyMode(mode: 'blended' | 'wboit' | 'dpoit') {
    if (is_iOS()) {
      console.warn('Transparency mode change is disabled on iOS devices.')
      return
    }

    this.#plugin.canvas3dContext!.setProps({
      /**
       * transparency
       * @default 'wboit'
       */
      // pixelScale,
      // pickScale,
      // resolutionMode,
      transparency: mode,
    })
  }

  /**
   * @reference /molstar/src/mol-plugin-ui/structure/quick-styles.tsx line 130
   */
  async setQuickStyle(style: 'default' | 'illustrative') {
    if (style === 'default') {
      await this.#plugin.managers.structure.component.setOptions({
        ...this.#plugin.managers.structure.component.state.options,
        ignoreLight: false,
      })

      const p = PD.getDefaultValues(PostprocessingParams)
      this.#plugin.canvas3d!.setProps({
        postprocessing: {
          outline: p.outline,
          occlusion: p.occlusion,
          shadow: p.shadow,
        },
      })
    } else {
      await this.#plugin.managers.structure.component.setOptions({
        ...this.#plugin.managers.structure.component.state.options,
        ignoreLight: true,
      })

      const pp = this.#plugin.canvas3d!.props.postprocessing
      this.#plugin.canvas3d!.setProps({
        postprocessing: {
          outline: {
            name: 'on',
            params:
              pp.outline.name === 'on'
                ? pp.outline.params
                : {
                    scale: 1,
                    color: Color(0x000000),
                    threshold: 0.33,
                    includeTransparent: true,
                  },
          },
          occlusion: {
            name: 'on',
            params:
              pp.occlusion.name === 'on'
                ? pp.occlusion.params
                : {
                    multiScale: { name: 'off', params: {} },
                    radius: 5,
                    bias: 0.8,
                    blurKernelSize: 15,
                    blurDepthBias: 0.5,
                    samples: 32,
                    resolutionScale: 1,
                    color: Color(0x000000),
                    transparentThreshold: 0.4,
                  },
          },
          shadow: { name: 'off', params: {} },
        },
      })
    }

    this.#plugin.events.canvas3d.settingsUpdated.next(undefined)
  }

  setCameraAxis(visible: boolean) {
    const AXES_OFF = {
      name: 'off',
    } as const
    const AXES_ON = structuredClone(
      VoraMolstarSpec.canvas3d!.camera!.helper!.axes!,
    )

    this.#plugin.canvas3d?.setProps({
      camera: {
        helper: {
          axes: visible ? AXES_ON : AXES_OFF,
        },
      },
    })
  }

  setDebug(debug: {
    instanceBoundingSpheres: boolean
    objectBoundingSpheres: boolean
    sceneBoundingSpheres: boolean
    visibleSceneBoundingSpheres: boolean
  }) {
    this.#plugin.commands.dispatch(PluginCommands.Canvas3D.SetSettings, {
      settings: {
        debug: {
          ...this.#plugin.canvas3d!.props.debug,
          ...debug,
        },
      },
    })
  }
}
