import Fuse from 'fuse.js'

import type {
  ICommander,
  ICommanderOption,
} from '@vrn-vora-front/components-base'
import { options } from './DefaultOptions'

class Commander implements ICommander {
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
          title: 'Editor navigation will be implemented later.',
          disabled: true,
        },
      ]
    }
  }

  constructor(defaultValue: string) {
    this.defaultValue = defaultValue
  }

  onSelect(option: ICommanderOption): void {
    if (option.onSelect) {
      option.onSelect()
    } else {
      console.debug(`Selected command: ${option.title}`)
      // TODO
    }
  }
}

export const DefaultCommander = new Commander('>')
export const EmptyCommander = new Commander('>')
