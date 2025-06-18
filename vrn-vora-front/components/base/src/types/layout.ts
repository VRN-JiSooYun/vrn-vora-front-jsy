import type { ICommander } from '../components/ActivityBar/Commander'

export type Layout = {
  activityBar: {
    banner: {
      visible: boolean
    }
    main: {
      commandCenter: {
        commander?: ICommander
      }
    }
    tool: {
      visible: boolean
    }
    favorite: {
      visible: boolean
    }
  }
  leftPanel: {
    width: number
    open: boolean
    active: string | null
  }
  bottomPanel: {
    height: number
    open: boolean
  }
  rightPanel: {
    width: number
    open: boolean
    active: string | null
  }
  statusBar: {}
}

export const DefaultLayout: Layout = {
  activityBar: {
    banner: {
      visible: false,
    },
    main: {
      commandCenter: {
        commander: undefined, // No commander by default
      },
    },
    tool: {
      visible: true,
    },
    favorite: {
      visible: false,
    },
  },
  leftPanel: {
    width: 224,
    open: true,
    active: 'navigator', // No active view by default
  },
  bottomPanel: {
    height: 160,
    open: false,
  },
  rightPanel: {
    width: 224,
    open: false,
    active: null, // No active view by default
  },
  statusBar: {},
}
