import {
  Canvas3DContext,
  DefaultCanvas3DParams,
  type PartialCanvas3DProps,
} from 'molstar/lib/mol-canvas3d/canvas3d'
import { MultiSampleParams } from 'molstar/lib/mol-canvas3d/passes/multi-sample'
import { OutlineParams } from 'molstar/lib/mol-canvas3d/passes/outline'
import { ShadowParams } from 'molstar/lib/mol-canvas3d/passes/shadow'
import { SsaoParams } from 'molstar/lib/mol-canvas3d/passes/ssao'
import { Color } from 'molstar/lib/mol-util/color'
import { ParamDefinition as PD } from 'molstar/lib/mol-util/param-definition'

export type VoraCanvasPresetName = 'default' | 'performance' | 'quality'

export type VoraCanvasContextPreset = Partial<{
  pixelScale: number
  pickScale: number
  resolutionMode: 'auto' | 'scaled' | 'native'
  transparency: 'blended' | 'wboit' | 'dpoit'
}>

export type VoraCanvasPreset = {
  canvas3d: PartialCanvas3DProps
  context: VoraCanvasContextPreset
}

const DEFAULT_MULTI_SAMPLE = PD.getDefaultValues(MultiSampleParams)
const DEFAULT_OCCLUSION = PD.getDefaultValues(SsaoParams)
const DEFAULT_SHADOW = PD.getDefaultValues(ShadowParams)
const DEFAULT_OUTLINE = PD.getDefaultValues(OutlineParams)

const DEFAULT_PRESET: VoraCanvasPreset = {
  // Mol* Viewer default baseline.
  canvas3d: {
    ...structuredClone(DefaultCanvas3DParams),
    renderer: {
      ...structuredClone(DefaultCanvas3DParams.renderer),
      backgroundColor: Color(0xfcfbf9),
    },
  },
  context: structuredClone(Canvas3DContext.DefaultProps),
}

const PERFORMANCE_PRESET: VoraCanvasPreset = {
  // DefaultCanvas3DParams based, adjusted for responsiveness/FPS.
  canvas3d: {
    cameraFog: { name: 'off', params: {} },
    dpoitIterations: 1,
    pickPadding: DefaultCanvas3DParams.pickPadding,
    multiSample: {
      ...DEFAULT_MULTI_SAMPLE,
      mode: 'off',
      sampleLevel: 0,
      reduceFlicker: false,
    },
    postprocessing: {
      ...structuredClone(DefaultCanvas3DParams.postprocessing),
      enabled: false,
      occlusion: { name: 'off', params: {} },
      shadow: { name: 'off', params: {} },
      outline: { name: 'off', params: {} },
      dof: { name: 'off', params: {} },
      antialiasing: { name: 'off', params: {} },
      sharpening: { name: 'off', params: {} },
      bloom: { name: 'off', params: {} },
    },
    hiZ: {
      ...structuredClone(DefaultCanvas3DParams.hiZ),
      enabled: true,
    },
    illumination: {
      ...structuredClone(DefaultCanvas3DParams.illumination),
      enabled: false,
    },
  },
  context: {
    pixelScale: 0.85,
    pickScale: 0.2,
    resolutionMode: 'scaled',
    transparency: 'wboit',
  },
}

const QUALITY_PRESET: VoraCanvasPreset = {
  // DefaultCanvas3DParams based, adjusted for visual quality.
  canvas3d: {
    cameraFog: structuredClone(DefaultCanvas3DParams.cameraFog),
    dpoitIterations: 4,
    pickPadding: DefaultCanvas3DParams.pickPadding,
    multiSample: {
      ...DEFAULT_MULTI_SAMPLE,
      mode: 'temporal',
      sampleLevel: 4,
      reduceFlicker: true,
      reuseOcclusion: true,
    },
    postprocessing: {
      ...structuredClone(DefaultCanvas3DParams.postprocessing),
      enabled: true,
      occlusion: {
        name: 'on',
        params: {
          ...DEFAULT_OCCLUSION,
          samples: 64,
          resolutionScale: 1,
        },
      },
      shadow: {
        name: 'on',
        params: {
          ...DEFAULT_SHADOW,
          steps: 2,
          maxDistance: 8,
          tolerance: 0.5,
        },
      },
      outline: {
        name: 'on',
        params: {
          ...DEFAULT_OUTLINE,
          includeTransparent: true,
        },
      },
    },
    hiZ: {
      ...structuredClone(DefaultCanvas3DParams.hiZ),
      enabled: false,
    },
    illumination: {
      ...structuredClone(DefaultCanvas3DParams.illumination),
      enabled: false,
    },
  },
  context: {
    pixelScale: 1.2,
    pickScale: 0.3,
    resolutionMode: 'native',
    transparency: 'dpoit',
  },
}

export function getVoraCanvasPreset(
  name: VoraCanvasPresetName,
): VoraCanvasPreset {
  if (name === 'default') return DEFAULT_PRESET
  return name === 'quality' ? QUALITY_PRESET : PERFORMANCE_PRESET
}
