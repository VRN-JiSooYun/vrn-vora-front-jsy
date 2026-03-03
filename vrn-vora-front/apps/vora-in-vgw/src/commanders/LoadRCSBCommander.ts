import type {
  ICommander,
  ICommanderOption,
} from '@vrn-vora-front/components-base'
import { useRCSBEntryIdsQuery } from '../queries/rcsbEntryIds'
import { useLayoutStore } from '../layout/store'
import { useVoraMolstar } from '../voramolstar/store'
import { kor2engByKeyboard } from '../utils/functions/kor2eng'

class LoadRCSBOption implements ICommanderOption {
  public readonly rcsb: {
    id: string
  }

  constructor(id: string) {
    this.rcsb = { id }
  }

  get title() {
    return `${this.rcsb.id}`
  }
}

class Commander implements ICommander {
  public readonly defaultValue = ''
  public readonly description = 'Load data from RCSB using a PDB code.'
  public readonly normalizeInput = (value: string) => kor2engByKeyboard(value)

  readonly #notGoodResult = [
    {
      title: 'No results found',
      disabled: true,
    },
  ]

  public onInput(value: string) {
    const { data, search } = useRCSBEntryIdsQuery()

    const allIds = data.value
    if (allIds == null) return this.#notGoodResult

    const trimmed = value.trim()

    return trimmed.length < 2
      ? [
          {
            title: 'Please enter at least 2 characters',
            disabled: true,
          },
        ]
      : search(trimmed)!.map((id) => new LoadRCSBOption(id))
  }

  public onSelect(option: ICommanderOption) {
    if (option instanceof LoadRCSBOption) {
      useVoraMolstar().addDataFromRCSB(option.rcsb.id)
    }

    useLayoutStore().setCommander(undefined)
  }
}

export const LoadRCSBCommander = new Commander()
