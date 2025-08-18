import type { AttachCallback, ErrorCallback } from './Callbacks'

/**
 * Application properties
 */
export type ApplicationProperties = {
  /**
   * The name of the default document stylesheet
   */
  StyleSheet: string
  /**
   * The end point of the ChemDraw web service
   */
  chemservice: string
}

/**
 * The options for creating and attaching a new ChemDraw JS instance
 */
export type AttachOptions = {
  /**
   *  The callback function to be invoked after the new ChemDraw JS instance is attached
   */
  callback?: AttachCallback
  /**
   * The configuration JSON object
   */
  config?: Configuration
  /**
   * The URL to a remote configuration file
   */
  configUrl?: string
  /**
   * The data to open a document while initializing ChemDraw JS
   */
  data?: string
  /**
   * The format of the data. The value should be one of the constants defined in DataFormatEnum.
   */
  dataFormat?: string
  /**
   * The object of the HTML element to be attached to
   */
  element?: HTMLElement
  /**
   * The callback function when ChemDraw JS is failed to load or attach
   */
  errorCallback?: ErrorCallback
  /**
   * The ID of the HTML element to be attached to
   */
  id?: string
  /**
   * The license file content to initialize ChemDraw JS
   */
  license?: string
  /**
   * The license file URL to initialize ChemDraw JS
   */
  licenseUrl?: string
  /**
   * Determines the view mode of ChemDraw JS
   */
  preservePageInfo?: boolean
  /**
   * Determines the initial state of ChemDraw JS (view only or editable)
   */
  viewonly?: boolean
}

/**
 * The ChemDraw JS configuration
 */
export type Configuration = {
  /**
   * Other application properties
   */
  appProperties: ApplicationProperties
  /**
   *  Feature toggles
   */
  features: Features
  /**
   * Toolbar layout
   */
  layout: ToolsLayout
}

/**
 * The event for content change handler
 */
export type ContentChangedEvent = {
  /**
   * The action name
   */
  action: string
}

/**
 * Features
 */
export type Features = {
  /**
   *  The list of disabled features
   */
  disabled: Array<string>
  /**
   * The list of enabled features
   */
  enabled: Array<string>
}

/**
 * Structure information on the canvas
 */
export type FragmentInfo = {
  /**
   * The structure CDXML string
   */
  cdxml: string
  /**
   * The structure height
   */
  height: number
  /**
   *  The fragment id
   */
  id: number
  /**
   *  The structure preview PNG picture encoded in BASE64
   */
  image: string
  /**
   *  The structure width
   */
  width: number
  /**
   *  The structure location x
   */
  x: number
  /**
   *  The structure location y
   */
  y: number
}

/**
 * Options for getting fragments information
 */
export type GetFragmentsInfoOptions = {
  /**
   * Optional The size of the border
   */
  borderSize?: number
  /**
   *  Optional Determines if the background should be transparent or not
   */
  transparentBackground?: boolean
}

/**
 * Options for getting the image information.
 */
export type ImageOptions = {
  /**
   * Optional The size of the border
   */
  borderSize?: number
  /**
   *  Optional Determines CDXML string is embedded in SVG string. Only works for SVG rendering
   */
  embedCDXML?: boolean
  /**
   *  Optional Determines if the background should be transparent or not
   */
  transparentBackground?: boolean
}

/**
 * The option for setting canvas size
 */
export type SetCanvasSizeOptions = {
  /**
   * Optional Determines whether crop the drawing when change the canvas size
   */
  doNotCropDrawings?: boolean
}

/**
 * The size object contains width and height
 */
export type Size = {
  /**
   * height in pixel
   */
  height: number
  /**
   *  width in pixel
   */
  width: number
}
/**
 * Tool
 */
export type Tool = {
  /**
   * Configure tool item order, it could be single tool or group tool
   */
  order: Array<string | ToolGroup>
}
/**
 * Group tool instance
 */
export type ToolGroup = {
  /**
   * Collapse mode："auto", "always", "never"
   */
  collapse: string
  /**
   * The number of columns of the expanded tool group panel
   */
  columns: string
  /**
   * The name of the tool group
   */
  group: string
  /**
   * The order of the sub tools
   */
  order: Array<string>
  /**
   * Optional The layout mode of the expanded tool group panel: "horizontal", "vertical"
   */
  writingMode?: 'horizontal' | 'vertical'
}
/**
 * Tools layout
 */
export type ToolsLayout = {
  /**
   * Toolbar orientation. "Horizontal", "Vertical"
   */
  orientation: 'Horizontal' | 'Vertical'
  /**
   *  The list of tools or tool groups
   */
  tools: Array<Tool>
}
