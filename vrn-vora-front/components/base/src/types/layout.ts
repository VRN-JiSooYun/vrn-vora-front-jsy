import type { ICommander } from '../components/ActivityBar/Commander'

export type LayoutState = {
  activityBar: {
    banner: {
      visible: boolean
    }
    main: {
      commandCenter: {
        open: boolean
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
  }
  bottomPanel: {
    height: number
    open: boolean
  }
  rightPanel: {
    width: number
    open: boolean
  }
  statusBar: {}
}

export const DefaultLayoutState: LayoutState = {
  activityBar: {
    banner: {
      visible: false,
    },
    main: {
      commandCenter: {
        open: false,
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
  },
  bottomPanel: {
    height: 200,
    open: true,
  },
  rightPanel: {
    width: 224,
    open: true,
  },
  statusBar: {},
}
