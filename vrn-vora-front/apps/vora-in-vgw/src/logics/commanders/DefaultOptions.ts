import type { ICommanderOption } from '@vrn-vora-front/components-base'
import { loadFile } from '../load'
import { useLayoutStateStore } from '../../stores/layoutState'
import { LoadMinkysPickCommander } from './LoadMinkysPickCommander'
import { LoadRCSBCommander } from './LoadRCSBCommander'

const LoadFileOption: ICommanderOption = {
  icon: 'file-code',
  title: 'Load File',
  onSelect() {
    // TODO
    loadFile()
    useLayoutStateStore().setCommander(false)
  },
} as const
const LoadCodeOption: ICommanderOption = {
  icon: 'file-code',
  title: 'Load from RCSB',
  onSelect() {
    useLayoutStateStore().setCommander(new LoadRCSBCommander())
  },
} as const

const LoadMinkysPickOption: ICommanderOption = {
  icon: 'bookmark',
  title: "Load from Minky's Pick",
  onSelect() {
    useLayoutStateStore().setCommander(new LoadMinkysPickCommander())
  },
} as const
const LoadPDBSummaryOption: ICommanderOption = {
  icon: 'search',
  title: 'Load from PDB Summary',
  disabled: true,
  onSelect() {
    // TODO
    // NOT_IMPLEMENTED
  },
} as const

export const options: ICommanderOption[] = [
  LoadFileOption,
  LoadCodeOption,
  LoadMinkysPickOption,
  LoadPDBSummaryOption,
]
