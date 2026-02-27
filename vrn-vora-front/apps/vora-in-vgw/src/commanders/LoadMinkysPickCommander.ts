import Fuse from 'fuse.js'

import type {
  ICommander,
  ICommanderOption,
} from '@vrn-vora-front/components-base'
import { useLayoutStore } from '../layout/store'
import { useVoraMolstar } from '../voramolstar/store'
import { vgwClient } from '../clients/VGWClient'
import { useNotificationStore } from '../notification/store'
import { kor2engByKeyboard } from '../utils/functions/kor2eng'

class MinkysPickOption implements ICommanderOption {
  public readonly minkysPick: {
    category: string
    detail: string
  }
  constructor(category: string, detail: string) {
    this.minkysPick = {
      category,
      detail,
    }
  }

  get title() {
    return `${this.minkysPick.category.toUpperCase()} - ${this.minkysPick.detail} `
  }
}

const MinkysPickOptions = (
  [
    ['akt1', '8UW7_A_B_WT_Terremoto'],
    ['akt1', '8UW9_A_B_E17K_Terremoto'],
    ['braf', '3C4C_A_PLX4720'],
    ['braf', '3OG7_A_V600E_PLX4720'],
    ['braf', '3OG7_B_V600E_PLX4720'],
    ['braf', '4RZV_B_R509H_PLX4032'],
    ['braf', '5CSX_A_BI882370'],
    ['cmet', '3U6H_A_WT_KIN8741'],
    ['cmet', '8AU3_A_Tepotinib'],
    ['cmet', '8VI1_A_D1228N_KIN7615'],
    ['craf', '3OMV_A_GDC0879a'],
    ['craf', '3OMV_B_GDC0879a'],
    ['fgfr3', '4K33_A_S582C_VNA100136'],
    ['fgfr3', '9CD7_B_Tyra300'],
    ['her2', '3PP0_A_Tucatinib'],
    ['her2', '7JXH_D_Lapatinib'],
    ['her2', '7JXH_D_Neratinib'],
    ['her2', '7JXH_D_Tucatinib'],
    ['her2', 'HER2_B_WT_STX721'],
    ['pkmyt1', '5VD1_A_PHA848125'],
    ['pkmyt1', '8D6E_A_RP6306'],
    ['usp1', '8A9K_D_KSQ4279'],
    ['usp1', '8A9K_D_ML323'],
    ['vrk1', '5UVF_A_BI4020'],
    ['vrk1', '5UVF_A_BI-D1870'],
    ['wee1', '5VC6_A_PHA848125'],
    ['wee1', '7N3U_A_Debio0123e'],
    ['wee1', '7N3U_A_ZN-c3'],
  ] as const
).map(([category, detail]) => new MinkysPickOption(category, detail))

class Commander implements ICommander {
  public readonly defaultValue = ''
  public readonly description = "Select a Minky's Pick"
  public readonly normalizeInput = (value: string) => kor2engByKeyboard(value)

  #fuse = new Fuse(MinkysPickOptions, {
    keys: ['minkysPick.category', 'minkysPick.detail'],
  })

  public readonly onInput = (input: string) => {
    return input === ''
      ? MinkysPickOptions // Return all options if input is empty
      : this.#fuse.search(input).map((e) => e.item)
  }
  public readonly onSelect = (option: ICommanderOption) => {
    if (option instanceof MinkysPickOption) {
      const url = vgwClient.getMinkysPickUrl(
        option.minkysPick.category,
        option.minkysPick.detail,
      )

      useVoraMolstar()
        .addDataFromUrl(url, [
          'minkyspick',
          option.minkysPick.category,
          option.minkysPick.detail,
        ])
        .catch((error) => {
          useNotificationStore().push({
            type: 'error',
            service: 'voramolstar',
            title: `Failed to load asset`,
            detail: error.message,
          })
        })
    }

    useLayoutStore().setCommander(undefined)
  }
}

export const LoadMinkysPickCommander = new Commander()
