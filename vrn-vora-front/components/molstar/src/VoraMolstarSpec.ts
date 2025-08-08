import { PluginBehaviors } from 'molstar/lib/mol-plugin/behavior'
import { PluginConfig } from 'molstar/lib/mol-plugin/config'
import { DefaultPluginSpec, PluginSpec } from 'molstar/lib/mol-plugin/spec'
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
    renderer: {
      backgroundColor: ColorNames.gainsboro,
    },
  },
  config: [[PluginConfig.VolumeStreaming.Enabled, false]],
}
