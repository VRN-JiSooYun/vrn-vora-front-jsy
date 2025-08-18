import type { SelectionChangedHandler } from './Callbacks'
import type { ImageOptions } from './JSONStructures'

export type ChemDrawDirectSelection = {
  /**
   * Returns true if part of a single molecule or grouped molecules is selected
   */
  containsPartialStructure(): boolean

  /**
   * Returns a CDXML string representing current selected drawing, throw an exception when nothing is selected.
   */
  getCDXML(): string

  /**
   * Returns PNG picture encoded in Base64 representing current selected drawing, throw an exception when nothingis selected.
   *
   * @param options - Optional options for getting PNG information
   */
  getImageUrl(options?: ImageOptions): string

  /**
   * Return SVG string representing current selected drawing, throw an exception when nothing is selected.
   *
   * @param options - Optional options for getting PNG information
   */
  getSVG(options?: ImageOptions): string

  /**
   * Returns true if nothing has been selected in ChemDraw and false if something has been selected.
   */
  isEmpty(): boolean

  /**
   * Returns the count of fully or partially selected objects or grouped objects, including molecules, arrows and etc.
   */
  numberOfObjects(): number

  /**
   * Returns the count of fully or partially selected molecules/grouped molecules.
   */
  numberOfStructures(): number

  /**
   * Sets a callback function which will be invoked when selection changed on the canvas.
   *
   * @param handler - the callback function
   */
  onChange(handler: SelectionChangedHandler): void
}
