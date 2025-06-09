import type { ICommanderOption } from '@vrn-vora-front/components-base'
import { loadFile, loadFromRCSB } from '../load'
import { useLayoutStateStore } from '../../stores/layoutState'
import { LoadMinkysPickCommander } from './LoadMinkysPickCommander'

const LoadFileOption: ICommanderOption = {
  icon: 'file-code',
  title: 'Load File',
  onSelect() {
    // TODO
    loadFile()
  },
} as const
const LoadCodeOption: ICommanderOption = {
  icon: 'file-code',
  title: 'Load from RCSB',
  onSelect() {
    // TODO
    loadFromRCSB()
  },
} as const

const LoadMinkysPickOption: ICommanderOption = {
  icon: 'bookmark',
  title: "Load from Minky's Pick",
  onSelect() {
    const { layoutState } = useLayoutStateStore()
    layoutState.activityBar.main.commandCenter.commander =
      LoadMinkysPickCommander
  },
} as const
const LoadPDBSummaryOption: ICommanderOption = {
  icon: 'search',
  title: 'Load from PDB Summary',
  disabled: true,
  onSelect() {
    // NOT_IMPLEMENTED
  },
} as const

export const options: ICommanderOption[] = [
  LoadFileOption,
  LoadCodeOption,
  LoadMinkysPickOption,
  LoadPDBSummaryOption,
]
