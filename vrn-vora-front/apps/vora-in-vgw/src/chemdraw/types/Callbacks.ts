import type { ChemDrawDirect } from './ChemDrawDirect'
import type { ContentChangedEvent } from './JSONStructures'

/**
 * A callback function which is called after ChemDraw JS is attached
 *
 * @param cdd - the new instance of ChemDraw JS
 */
export type AttachCallback = (cdd: ChemDrawDirect) => void

/**
 * A callback function which is called after a new configuration is loaded
 *
 * @param error - the error message during the loading process
 */
export type ConfigLoadCallback = (error?: string) => void

/**
 * The callback function which will return the event
 *
 * @param error - the action description when does changes on canvas
 */
export type ContentChangedHandler = (event: ContentChangedEvent) => void

/**
 * Callback function indicating error happens
 *
 * @param error - The error detail
 */
export type ErrorCallback = (error: Error) => void

/**
 * The callback function which will return the number and error
 *
 * @param value - the result number
 * @param error - the error message if any exception occurs
 */
export type GetNumberCallback = (value: number, error: string) => void

/**
 * The callback function which will return the string and error
 *
 * @param content - the result string
 * @param error - the error message if some exceptions occur
 */
export type GetTextContentCallback = (content: string, error: string) => void

/**
 * The callback function which will return the CDXML string and error
 *
 * @param cdxmlStr - the CDXML string
 * @param error - the error message if some exceptions occur
 */
export type LoadDocumentCallback = (cdxmlStr: string, error: string) => void

/**
 * The callback function of selection changed event.
 */
export type SelectionChangedHandler = () => void
