import { Color } from 'molstar/lib/mol-util/color'
import type { VoraMolstarController } from '../VoraMolstarController'
import { PluginCommands } from 'molstar/lib/mol-plugin/commands'

export class SettingManager {
  readonly wrapper: VoraMolstarController

  constructor(wrapper: VoraMolstarController) {
    this.wrapper = wrapper
  }

  #changeBackgroundDispachted = NaN
  setBackgroundColor(hexStyleColorString: string) {
    const color = Color.fromHexStyle(hexStyleColorString)

    cancelAnimationFrame(this.#changeBackgroundDispachted)
    this.#changeBackgroundDispachted = requestAnimationFrame(() => {
      const plugin = this.wrapper.plugin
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

  get backgroundColor() {
    const plugin = this.wrapper.plugin

    const colorInNumber = plugin.canvas3d!.props.renderer.backgroundColor
    const colorInHexString = Color.toHexStyle(colorInNumber)

    return colorInHexString
  }
}
