import { CameraHelperParams } from 'molstar/lib/mol-canvas3d/helper/camera-helper'
import { PluginBehaviors } from 'molstar/lib/mol-plugin/behavior'
import { PluginConfig } from 'molstar/lib/mol-plugin/config'
import {
  // DefaultPluginSpec,
  PluginSpec,
} from 'molstar/lib/mol-plugin/spec'
import { ColorNames } from 'molstar/lib/mol-util/color/names'

export const VoraMolstarSpec: PluginSpec = {
  // ...DefaultPluginSpec(),
  actions: [],
  behaviors: [
    // PluginSpec.Behavior(PluginBehaviors.Representation.HighlightLoci),
    // PluginSpec.Behavior(
    //   PluginBehaviors.Representation.DefaultLociLabelProvider,
    // ),
    // PluginSpec.Behavior(PluginBehaviors.Representation.SelectLoci),
    PluginSpec.Behavior(PluginBehaviors.Camera.CameraAxisHelper),
    PluginSpec.Behavior(PluginBehaviors.CustomProps.Interactions),
  ],
  animations: [],

  // src/mol-canvas3d/canvas3d.ts
  canvas3d: {
    /*
     * 1️⃣ Far Clipping Plane 계산
     * const normalizedFar = Math.max(clipFar ? radius : radiusMax, minFar);
     * 2️⃣ Near Clipping Plane 제한
     * near = Math.max(Math.min(radiusMax, minNear), near);
     * 3️⃣ 최대 줌아웃 거리 제한
     * const maxDistance = Math.min(Math.max(camera.state.radiusMax * 1000, 0.01), p.maxDistance);
     *
     * camera.radiusMax = getSceneRadius()
     * getSceneRadius() = scene.boundingSphere.radius * p.sceneRadiusFactor
     * default 1
     * min: 1
     * max: 10
     */
    sceneRadiusFactor: 10,
    // src/mol-canvas3d/controls/trackball.ts
    trackball: {
      // minDistance: 0,
      // maxDistance: 1e250,

      /**
       * minDistance = minDistanceFactor * boundingSphere.radius + minDistancePadding
       * maxDistance = max(maxDistanceFactor * boundingSphere.radius, maxDistanceMin)
       */
      autoAdjustMinMaxDistance: {
        name: 'on',
        params: {
          minDistanceFactor: 0, // default 0, same as default
          minDistancePadding: 0, // default 5
          maxDistanceFactor: 10, // default 10, same as default
          maxDistanceMin: Number.POSITIVE_INFINITY, // default 20
        },
      },
    },
    cameraClipping: {
      far: false,
      minNear: 0.1,
      radius: 0,
    },
    cameraFog: {
      name: 'off',
      params: {},
      // params: {
      //   /**
      //    * @default 15
      //    * @min 1
      //    * @max 100
      //    * @step 1
      //    */
      //   intensity: 15,
      // },
    },
    /**
     * @default 3
     * @min 0
     * @max 10
     * @step 1
     *
     * Extra pixels to around target to check in case target is empty.
     *
     * This is a 'buffer' area that allows objects to be selected even if the click accuracy is low (even if it's only near the click point) when the user clicks on a very small object.
     */
    pickPadding: 10,
    camera: {
      mode: 'perspective',
      helper: {
        // src/mol-canvas3d/helper/camera-helper.ts
        // const AxesParams
        axes: {
          name: 'on',
          params: {
            ...CameraHelperParams.axes.defaultValue.params,
            location: 'bottom-right',
            locationOffsetX: 20,
            locationOffsetY: 8,
          },
        },
      },
    },
    postprocessing: {
      occlusion: {
        name: 'on',
        params: {
          samples: 32,
          multiScale: false,
          radius: 5,
          bias: 0.8,
          blurKernelSize: 15,
          blurDepthBias: 0.5,
          resolutionScale: 1,
          color: 0x000000,
        },
      },
      shadow: {
        name: 'off',
        params: {},
      },
      outline: {
        name: 'off',
        params: {},
      },
      dof: {
        name: 'off',
        params: {},
      },
    },
    // src/mol-canvas3d/passes/marking.ts
    // export const MarkingParams
    marking: {
      highlightEdgeColor: ColorNames.black,
      highlightEdgeStrength: 1,

      selectEdgeStrength: 0, // NO selection outline

      edgeScale: 1,
      ghostEdgeStrength: 1,
      innerEdgeFactor: 3,
    },
    // src/mol-gl/renderer.ts
    // export const RendererParams
    renderer: {
      // 'The minimum opacity value needed for an object to be pickable.'
      // default 0.5, min 0.0, max 1.0, step 0.01
      pickingAlphaThreshold: 0.05,

      backgroundColor: ColorNames.white, // default black

      // PD.Select(1, [[1, 'Highlight'], [2, 'Select']])
      // 1 for Highlight first,
      // 2 for Select first
      markerPriority: 2,
      selectColor: ColorNames.orchid, // default green
      selectStrength: 0.85, // default 0.3 max 1 min 0 step 0.1
      highlightStrength: 0,
    },
  },
  config: [
    // src/mol-plugin/config.ts
    [PluginConfig.VolumeStreaming.Enabled, false],
    //  * @min 0.1
    //  * @max 2
    //  * @step 0.05
    //  * @default 1
    [PluginConfig.General.PixelScale, 1],
  ],
} as const
