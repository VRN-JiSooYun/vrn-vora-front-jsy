export type LayoutDetails = {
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
    visible: boolean
  }
  rightPanel: {
    width: number
    open: boolean
  }
  statusBar: {}
}

export const DefaultLayoutDetails: LayoutDetails = {
  activityBar: {
    sub1: {
      visible: true,
    },
    sub2: {
      visible: true,
    },
  },
  leftPanel: {
    width: 224,
    open: true,
  },
  bottomPanel: {
    height: 200,
    visible: true,
  },
  rightPanel: {
    width: 224,
    open: true,
  },
  statusBar: {},
}
