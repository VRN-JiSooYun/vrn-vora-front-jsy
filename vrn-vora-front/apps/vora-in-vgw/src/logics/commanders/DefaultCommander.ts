import Fuse from 'fuse.js'

import type {
  ICommander,
  ICommanderOption,
} from '@vrn-vora-front/components-base'
import { options } from './DefaultOptions'

class DefaultCommander implements ICommander {
  static Singleton = new DefaultCommander()
  public readonly defaultValue: string
  public readonly description =
    "Please start with '>' to see available commands"

  #fuse = new Fuse(options, { keys: ['title'] })
  onInput = (input: string) => {
    if (input.startsWith('>')) {
      const trimmedInput = input.trim().slice(1)

      return trimmedInput === ''
        ? options // Return all options if input is just '>'
        : this.#fuse.search(trimmedInput).map((e) => e.item)
    } else {
      return [
        {
          title: "Please start with '>' to see available commands",
          disabled: true,
        },
      ]
    }
  }

  constructor(defaultValue = '>') {
    this.defaultValue = defaultValue
  }

  onSelect(option: ICommanderOption): void {
    if (option.onSelect) {
      option.onSelect()
    } else {
      console.log(`Selected command: ${option.title}`)
      // TODO
    }
  }
}

export { DefaultCommander }
