export type LayoutDetails = {
  banner: {
    visible: boolean
  }
  activityBar: {
    sub1: {
      visible: boolean
    }
    sub2: {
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

export const DefaultLayoutDetails: LayoutDetails = {
  banner: {
    visible: false,
  },
  activityBar: {
    sub1: {
      visible: true,
    },
    sub2: {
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
