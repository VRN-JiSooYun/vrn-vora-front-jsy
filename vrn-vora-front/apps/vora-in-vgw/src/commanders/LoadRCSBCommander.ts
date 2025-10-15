import type {
  ICommander,
  ICommanderOption,
} from '@vrn-vora-front/components-base'
import { useRCSBEntryIdsQuery } from '../queries/rcsbEntryIds'
import { useLayoutStore } from '../layout/store'
import { useVoraMolstar } from '../voramolstar/store'
import { rcsbClient } from '../clients/RCSBClient'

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
      const url = rcsbClient.getPDBUrl(option.rcsb.id)
      useVoraMolstar().addData(url, ['rcsb', option.rcsb.id.toUpperCase()])
    }

    useLayoutStore().setCommander(undefined)
  }
}

export const LoadRCSBCommander = new Commander()
