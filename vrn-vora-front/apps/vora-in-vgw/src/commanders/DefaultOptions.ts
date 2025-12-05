import type { ICommanderOption } from '@vrn-vora-front/components-base'
import { loadFile } from '../utils/functions/file'
import { useLayoutStore } from '../layout/store'
import { LoadMinkysPickCommander } from './LoadMinkysPickCommander'
import { LoadRCSBCommander } from './LoadRCSBCommander'
import { useVoraMolstar } from '../voramolstar/store'

const OpenSessionOption: ICommanderOption = {
  title: 'Open Session',
  onSelect() {
    // TODO
  },
  disabled: true,
} as const
const LoadFileOption: ICommanderOption = {
  title: 'Load File',
  onSelect() {
    loadFile().then(async (files) => {
      for (const file of files) {
        await useVoraMolstar().addDataFromFile(file)
      }
    })
    useLayoutStore().setCommander(undefined)
  },
} as const
const LoadCodeOption: ICommanderOption = {
  title: 'Load from RCSB',
  onSelect() {
    useLayoutStore().setCommander(LoadRCSBCommander)
  },
} as const

const LoadMinkysPickOption: ICommanderOption = {
  title: "Load from Minky's Pick",
  onSelect() {
    useLayoutStore().setCommander(LoadMinkysPickCommander)
  },
} as const
const FitViewAllEntriesOption: ICommanderOption = {
  title: 'Fit View to All Structures',
  onSelect() {
    const p = useVoraMolstar().vm!.plugin
    // TODO refactor (code duplication, make toCenter(in VoraInteractionManager) method optional)
    p.managers.camera.focusSphere(p.canvas3d!.boundingSphereVisible)
    useLayoutStore().setCommander(undefined)
  },
} as const

export const options: ICommanderOption[] = [
  OpenSessionOption,
  LoadFileOption,
  LoadCodeOption,
  LoadMinkysPickOption,
  FitViewAllEntriesOption,
]
