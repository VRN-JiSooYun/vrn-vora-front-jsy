import type { ICommanderOption } from '@vrn-vora-front/components-base'
import { loadFile } from '../logics/resource'
import { useLayoutStore } from '../stores/layout'
import { LoadMinkysPickCommander } from './LoadMinkysPickCommander'
import { LoadRCSBCommander } from './LoadRCSBCommander'
import { useEntriesStore } from '../stores/entries'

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
    // TODO
    loadFile().then(async (files) => {
      const { addFile } = useEntriesStore()
      for (const file of files) {
        await addFile(file)
        await new Promise((resolve) => {
          setTimeout(() => {
            resolve(undefined)
          }, 500)
        })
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
const LoadVoronoiInternalOption: ICommanderOption = {
  title: 'Load from Voronoi Intenal',
  disabled: true,
  onSelect() {
    // TODO
    // NOT_IMPLEMENTED
  },
} as const
const LoadPDBSummaryOption: ICommanderOption = {
  title: 'Load from PDB Summary',
  disabled: true,
  onSelect() {
    // TODO
    // NOT_IMPLEMENTED
  },
} as const
const FitViewAllEntriesOption: ICommanderOption = {
  title: 'Fit View to All Entries',
  disabled: true,
  onSelect() {
    // TODO
    // NOT_IMPLEMENTED
  },
} as const
const FitViewEntryOption: ICommanderOption = {
  title: 'Fit View to an Entry',
  disabled: true,
  onSelect() {
    // TODO
    // NOT_IMPLEMENTED
  },
} as const
const FitViewSelectedEntityOption: ICommanderOption = {
  title: 'Fit View to Selected Entity',
  disabled: true,
  onSelect() {
    // TODO
    // NOT_IMPLEMENTED
  },
} as const

export const options: ICommanderOption[] = [
  OpenSessionOption,
  LoadFileOption,
  LoadCodeOption,
  LoadMinkysPickOption,
  LoadVoronoiInternalOption,
  LoadPDBSummaryOption,
  FitViewAllEntriesOption,
  FitViewEntryOption,
  FitViewSelectedEntityOption,
]
