import type {
  ICommander,
  ICommanderOption,
} from '@vrn-vora-front/components-base'
import { options } from './DefaultOptions'

export const DefaultCommander: ICommander = {
  defaultValue: '>',
  description: "Please start with '>' to see available commands",
  onInput: (input: string) => {
    if (input.startsWith('>')) {
      // All registered commands
      // TODO filter by input
      return options
    } else {
      return [
        {
          title: "Please start with '>' to see available commands",
          disabled: true,
        },
      ]
    }
  },

  onSelect(option: ICommanderOption) {
    if (option.onSelect) {
      option.onSelect()
    } else {
      console.log(`Selected command: ${option.title}`)
      // TODO
    }
  },
}
