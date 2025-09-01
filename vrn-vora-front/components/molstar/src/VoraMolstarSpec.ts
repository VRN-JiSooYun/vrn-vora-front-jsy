import { PluginBehaviors } from 'molstar/lib/mol-plugin/behavior'
import { PluginConfig } from 'molstar/lib/mol-plugin/config'
import { DefaultPluginSpec, PluginSpec } from 'molstar/lib/mol-plugin/spec'
import { Color } from 'molstar/lib/mol-util/color'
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
  ],
  animations: [],
  canvas3d: {
    // src/mol-canvas3d/passes/marking.ts
    marking: {
      selectEdgeColor: ColorNames.purple2,
    },
    // src/mol-gl/renderer.ts
    renderer: {
      backgroundColor: ColorNames.white, // default black
      selectColor: ColorNames.purple2, // default green
      selectStrength: 1, // default 0.3 max 1 min 0 step 0.1
    },
  },
  config: [
    // src/mol-plugin/config.ts
    [PluginConfig.VolumeStreaming.Enabled, false],
  ],
}
