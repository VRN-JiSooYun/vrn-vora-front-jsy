import { Color } from 'molstar/lib/mol-util/color'
import { PluginCommands } from 'molstar/lib/mol-plugin/commands'
import { is_iOS } from 'molstar/lib/mol-util/browser'
import { PostprocessingParams } from 'molstar/lib/mol-canvas3d/passes/postprocessing'
import { ParamDefinition as PD } from 'molstar/lib/mol-util/param-definition'
import { BehaviorSubject } from 'rxjs'
import { VoraMolstar } from '../VoraMolstar'
import { VoraMolstarSpec } from '../VoraMolstarSpec'
import {
  getVoraCanvasPreset,
  type VoraCanvasPresetName,
} from './VoraCanvasPreset'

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
  readonly pickScale = new BehaviorSubject<number>(0.25)
  readonly resolutionMode = new BehaviorSubject<'auto' | 'scaled' | 'native'>(
    'auto',
  )
  readonly transparencyMode = new BehaviorSubject<
    'blended' | 'wboit' | 'dpoit'
  >('wboit')

  readonly postprocessingEnabled = new BehaviorSubject<boolean>(true)
  readonly antialiasingEnabled = new BehaviorSubject<boolean>(false)
  readonly sharpeningEnabled = new BehaviorSubject<boolean>(false)
  readonly bloomEnabled = new BehaviorSubject<boolean>(false)
  readonly cameraFogEnabled = new BehaviorSubject<boolean>(false)
  readonly dpoitIterations = new BehaviorSubject<number>(3)
  readonly pickPadding = new BehaviorSubject<number>(10)
  readonly multiSampleMode = new BehaviorSubject<string>('off')
  readonly multiSampleSampleLevel = new BehaviorSubject<number>(0)
  readonly multiSampleReduceFlicker = new BehaviorSubject<boolean>(false)
  readonly multiSampleReuseOcclusion = new BehaviorSubject<boolean>(false)
  readonly hiZEnabled = new BehaviorSubject<boolean>(false)
  readonly illuminationEnabled = new BehaviorSubject<boolean>(false)

  constructor(vm: VoraMolstar) {
    this.vm = vm

    this.#plugin.events.canvas3d.settingsUpdated.subscribe(() => {
      const props = this.#plugin.canvas3d!.props
      const pp = props.postprocessing
      this.backgroundColor.next(props.renderer.backgroundColor)
      this.cameraMode.next(props.camera.mode)
      this.occlusion.next(pp.occlusion.name)
      this.shadow.next(pp.shadow.name)
      this.outline.next(pp.outline.name)
      this.depthOfField.next(pp.dof.name)
      this.postprocessingEnabled.next(pp.enabled)
      this.antialiasingEnabled.next(pp.antialiasing.name !== 'off')
      this.sharpeningEnabled.next(pp.sharpening.name !== 'off')
      this.bloomEnabled.next(pp.bloom.name !== 'off')
      this.cameraFogEnabled.next(props.cameraFog.name === 'on')
      this.dpoitIterations.next(props.dpoitIterations)
      this.pickPadding.next(props.pickPadding)
      this.multiSampleMode.next(props.multiSample.mode)
      this.multiSampleSampleLevel.next(props.multiSample.sampleLevel)
      this.multiSampleReduceFlicker.next(props.multiSample.reduceFlicker)
      this.multiSampleReuseOcclusion.next(props.multiSample.reuseOcclusion)
      this.hiZEnabled.next(props.hiZ.enabled)
      this.illuminationEnabled.next(props.illumination.enabled)

      this.cameraAxisVisible.next(props.camera.helper.axes.name)
    })

    this.#plugin.canvas3dInitialized.then(() => {
      this.#plugin.canvas3dContext!.changed!.subscribe(() => {
        const context = this.#plugin.canvas3dContext!.props
        this.pixelScale.next(context.pixelScale)
        this.pickScale.next(context.pickScale)
        this.resolutionMode.next(context.resolutionMode)
        this.transparencyMode.next(context.transparency)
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
    const currentPostprocessing = this.#plugin.canvas3d!.props.postprocessing

    this.#plugin.commands.dispatch(PluginCommands.Canvas3D.SetSettings, {
      settings: {
        postprocessing: {
          ...currentPostprocessing,
          enabled: enable ? true : currentPostprocessing.enabled,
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

    const currentPostprocessing = this.#plugin.canvas3d!.props.postprocessing
    this.#plugin.commands.dispatch(PluginCommands.Canvas3D.SetSettings, {
      settings: {
        postprocessing: {
          ...currentPostprocessing,
          enabled: enable ? true : currentPostprocessing.enabled,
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

    const currentPostprocessing = this.#plugin.canvas3d!.props.postprocessing
    this.#plugin.commands.dispatch(PluginCommands.Canvas3D.SetSettings, {
      settings: {
        postprocessing: {
          ...currentPostprocessing,
          enabled: enable ? true : currentPostprocessing.enabled,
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

    const currentPostprocessing = this.#plugin.canvas3d!.props.postprocessing
    this.#plugin.commands.dispatch(PluginCommands.Canvas3D.SetSettings, {
      settings: {
        postprocessing: {
          ...currentPostprocessing,
          enabled: enable ? true : currentPostprocessing.enabled,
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

  setResolutionMode(mode: 'auto' | 'scaled' | 'native') {
    this.#plugin.canvas3dContext!.setProps({
      resolutionMode: mode,
    })
  }

  setPostprocessingEnabled(enabled: boolean) {
    this.#plugin.canvas3d!.setProps({
      postprocessing: {
        ...this.#plugin.canvas3d!.props.postprocessing,
        enabled,
      },
    })
    this.#plugin.events.canvas3d.settingsUpdated.next(undefined)
  }

  setAntialiasingEnabled(enabled: boolean) {
    const pp = this.#plugin.canvas3d!.props.postprocessing
    const defaults = PD.getDefaultValues(PostprocessingParams)
    const antialiasing = enabled
      ? pp.antialiasing.name !== 'off'
        ? pp.antialiasing
        : defaults.antialiasing
      : ({ name: 'off', params: {} } as const)

    this.#plugin.canvas3d!.setProps({
      postprocessing: {
        ...pp,
        enabled: enabled ? true : pp.enabled,
        antialiasing,
      },
    })
    this.#plugin.events.canvas3d.settingsUpdated.next(undefined)
  }

  setSharpeningEnabled(enabled: boolean) {
    const pp = this.#plugin.canvas3d!.props.postprocessing
    const defaults = PD.getDefaultValues(PostprocessingParams)
    const sharpening = enabled
      ? pp.sharpening.name !== 'off'
        ? pp.sharpening
        : defaults.sharpening
      : ({ name: 'off', params: {} } as const)

    this.#plugin.canvas3d!.setProps({
      postprocessing: {
        ...pp,
        enabled: enabled ? true : pp.enabled,
        sharpening,
      },
    })
    this.#plugin.events.canvas3d.settingsUpdated.next(undefined)
  }

  setBloomEnabled(enabled: boolean) {
    const pp = this.#plugin.canvas3d!.props.postprocessing
    const defaults = PD.getDefaultValues(PostprocessingParams)
    const bloom = enabled
      ? pp.bloom.name !== 'off'
        ? pp.bloom
        : defaults.bloom
      : ({ name: 'off', params: {} } as const)

    this.#plugin.canvas3d!.setProps({
      postprocessing: {
        ...pp,
        enabled: enabled ? true : pp.enabled,
        bloom,
      },
    })
    this.#plugin.events.canvas3d.settingsUpdated.next(undefined)
  }

  setCameraFogEnabled(enabled: boolean) {
    const current = this.#plugin.canvas3d!.props.cameraFog
    const cameraFog = enabled
      ? current.name === 'on'
        ? current
        : ({
            name: 'on',
            params: {
              intensity: 15,
            },
          } as const)
      : ({
          name: 'off',
          params: {},
        } as const)

    this.#plugin.canvas3d!.setProps({ cameraFog })
    this.#plugin.events.canvas3d.settingsUpdated.next(undefined)
  }

  setDpoitIterations(value: number) {
    this.#plugin.canvas3d!.setProps({
      dpoitIterations: Math.max(0, Math.round(value)),
    })
    this.#plugin.events.canvas3d.settingsUpdated.next(undefined)
  }

  setPickPadding(value: number) {
    this.#plugin.canvas3d!.setProps({
      pickPadding: Math.max(0, Math.round(value)),
    })
    this.#plugin.events.canvas3d.settingsUpdated.next(undefined)
  }

  setMultiSampleMode(mode: string) {
    this.#plugin.canvas3d!.setProps({
      multiSample: {
        ...this.#plugin.canvas3d!.props.multiSample,
        mode,
      },
    })
    this.#plugin.events.canvas3d.settingsUpdated.next(undefined)
  }

  setMultiSampleSampleLevel(value: number) {
    this.#plugin.canvas3d!.setProps({
      multiSample: {
        ...this.#plugin.canvas3d!.props.multiSample,
        sampleLevel: Math.max(0, Math.round(value)),
      },
    })
    this.#plugin.events.canvas3d.settingsUpdated.next(undefined)
  }

  setMultiSampleReduceFlicker(enabled: boolean) {
    this.#plugin.canvas3d!.setProps({
      multiSample: {
        ...this.#plugin.canvas3d!.props.multiSample,
        reduceFlicker: enabled,
      },
    })
    this.#plugin.events.canvas3d.settingsUpdated.next(undefined)
  }

  setMultiSampleReuseOcclusion(enabled: boolean) {
    this.#plugin.canvas3d!.setProps({
      multiSample: {
        ...this.#plugin.canvas3d!.props.multiSample,
        reuseOcclusion: enabled,
      },
    })
    this.#plugin.events.canvas3d.settingsUpdated.next(undefined)
  }

  setHiZEnabled(enabled: boolean) {
    this.#plugin.canvas3d!.setProps({
      hiZ: {
        ...this.#plugin.canvas3d!.props.hiZ,
        enabled,
      },
    })
    this.#plugin.events.canvas3d.settingsUpdated.next(undefined)
  }

  setIlluminationEnabled(enabled: boolean) {
    this.#plugin.canvas3d!.setProps({
      illumination: {
        ...this.#plugin.canvas3d!.props.illumination,
        enabled,
      },
    })
    this.#plugin.events.canvas3d.settingsUpdated.next(undefined)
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

  setCanvasPreset(name: VoraCanvasPresetName) {
    const preset = getVoraCanvasPreset(name)
    const context = {
      ...preset.context,
      ...(is_iOS() && preset.context.transparency === 'dpoit'
        ? { transparency: 'wboit' as const }
        : {}),
    }
    const canvasSettings = structuredClone(preset.canvas3d)

    this.#plugin.canvas3dContext?.setProps(context)
    this.#plugin.canvas3d?.setProps(canvasSettings)
    // Canvas preset setProps can settle asynchronously; sync UI state on next frame.
    requestAnimationFrame(() => {
      this.#plugin.events.canvas3d.settingsUpdated.next(undefined)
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
          enabled: true,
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
          enabled: true,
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
