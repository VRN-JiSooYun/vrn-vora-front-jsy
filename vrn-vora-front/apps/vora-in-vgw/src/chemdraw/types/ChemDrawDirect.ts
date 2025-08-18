import type {
  ConfigLoadCallback,
  ContentChangedHandler,
  GetNumberCallback,
  GetTextContentCallback,
  LoadDocumentCallback,
} from './Callbacks'
import type { ChemDrawDirectSelection } from './ChemDrawDirectSelection'
import type {
  Configuration,
  FragmentInfo,
  GetFragmentsInfoOptions,
  ImageOptions,
  SetCanvasSizeOptions,
  Size,
} from './JSONStructures'

export type ChemDrawDirect = {
  /**
   * Appends a new product to the reaction present in the current drawing.
   * If there are products present, the new product will be added to the right of the right-most product.
   * If no reaction is present, a new arrow will be added to the center of the canvas along with the product.
   *
   * @param cdxml - the CDXML string
   * @returns number the ID of the new product
   */
  addProduct(cdxml: string): number
  /**
   * Appends a new reactant to the reaction present in the current drawing.
   * If there are reactants present, the new reactant is added to the left of the left-most reactant.
   * If no reaction is present, a new arrow is added to the center of the canvas along with the reactant.
   *
   * @param cdxml - the CDXML string
   * @returns number the ID of the new reactant
   */
  addReactant(cdxml: string): number

  /**
   * Appends a new reagent to the reaction present in the current drawing.
   * The reagent is added to the top of the reaction arrow and above the top-most reagent if there are any already.
   * If no reaction is present, a new arrow is added to the center of the canvas, along with the reagent.
   *
   * @param cdxml
   * @returns number the ID of the new reagent
   */
  addReagent(cdxml: string): number

  /**
   * Clears all drawings on the ChemDraw canvas. This operation is not undoable.
   * And ChemDraw will not prompt the user to confirm the operation.
   */
  clear(): void

  /**
   * Converts structure string to CDXML format.
   *
   * @param content - the structure string
   * @param mimeType - the string format type, ex: chemical/x-cdx, chemical/x-mdl-molfile, chemical/x-helm
   * @param callback - the callback function to be called after the result is generated
   */
  convertToCDXML(
    content: string,
    mimeType: string,
    callback: GetTextContentCallback,
  ): void

  /**
   * Returns reactions information of the current drawing.
   * This call is asynchronous and a callback function must be provided that is informed when the results are available.
   *
   * @param callback - function when finish loading
   */
  findReactions(callback: GetTextContentCallback): void

  /**
   * Resizes ChemDraw instance to fit to the container
   */
  fitToContainer(): void

  /**
   * Gets information of all fragments on the canvas which contains CDXML string and preview PNG picture
   *
   * @param options - Optional the options for getting fragments information
   * @returns an array of fragments information which contains CDXML string and preview PNG picture
   */
  getAllFragmentsInfo(options?: GetFragmentsInfoOptions): Array<FragmentInfo>

  /**
   * Returns a CDX base64 string representing the current drawing.
   *
   * @returns a CDX base64 string representing the current drawing
   */
  getB64CDX(): string

  /**
   * Returns a CDXML string representing the current drawing.
   *
   * @returns a CDXML string representing the current drawing
   */
  getCDXML(): string

  /**
   * Gets ChemDraw JS's current canvas size.
   *
   * @returns ChemDraw JS's current canvas size
   */
  getCanvasSize(): Size

  /**
   * Gets the underlying document name which is saved in the CDXML.
   *
   * @returns the underlying document name which is saved in the CDXML
   */
  getDocumentName(): string

  /**
   * Returns an array of strings describing the chemical errors that are present in the current drawings.
   *
   * @returns an array of strings describing the chemical errors that are present in the current drawings
   */
  getErrors(): Array<string>

  /**
   * Gets fragments information which contains CDXML string and preview PNG picture
   *
   * @param options - Optional the options for getting fragments information
   * @returns an array of fragments information which contains CDXML string and preview PNG picture
   */
  getFragmentsInfo(options?: GetFragmentsInfoOptions): Array<FragmentInfo>

  /**
   * Returns a URL string which points to a PNG representation of the current drawing.
   * The image contents are encoded in the URL so that it can be used offline.
   *
   * To get an image without border, you should use getImgUrl({'borderSize': 0 }).
   *
   * @param options - Optional options for getting PNG information
   * @returns a URL string which points to a PNG representation of the current drawing
   */
  getImgUrl(options: ImageOptions): string

  /**
   * Translates the current drawing into an InChI representation.
   * This call is asynchronous.
   * A callback function can to be provided and it will be invoked after the result is generated.
   *
   * @param callback - the callback function to be called after the result is generated
   */
  getInChl(callback: GetTextContentCallback): void

  /**
   * Translates the current drawing into an InChIKey representation.
   * This call is asynchronous.
   * A callback function can to be provided and it will be invoked after the result is generated.
   *
   * @param callback - the callback function to be called after the result is generated
   */
  getInChlKey(callback: GetTextContentCallback): void

  /**
   * Translates the current drawing into a MOL v2000 representation.
   * This call is asynchronous.
   * A callback function can to be provided and it will be invoked after the result is generated.
   *
   * @params callback - the callback function to be called after the result is generated
   */
  getMOL(callback: GetTextContentCallback): void

  /**
   * Translates the current drawing into a MOL v3000 representation.
   * This call is asynchronous.
   * A callback function can to be provided and it will be invoked after the result is generated
   *
   * @param callback - the callback function to be called after the result is generated
   */
  getMOLV3000(callback: GetTextContentCallback): void

  /**
   * Gets molecular weight of the structure.
   *
   * @param content - the structure string
   * @param mimeType - the string format type, ex: chemical/x-cdx, chemical/x-mdl-molfile, chemical/x-helm
   * @param callback - the callback function to be called after the result is generated
   */
  getMolecularWeight(
    content: string,
    mimeType: string,
    callback: GetNumberCallback,
  ): void

  /**
   * Returns properties of the current drawing.
   * This call is asynchronous.
   * A callback function can to be provided and it will be invoked after the result is generated
   *
   * @param callback - the callback function to be called after the result is generated
   */
  getProperties(callback: GetTextContentCallback): void

  /**
   * Translates the current drawing into a RXN v2000 representation.
   * This call is asynchronous.
   * A callback function can to be provided and it will be invoked after the result is generated.
   *
   * @param callback - the callback function to be called after the result is generated
   */
  getRXN(callback: GetTextContentCallback): void

  /**
   * Translates the current drawing into a RXN v3000 representation.
   * This call is asynchronous.
   * A callback function can to be provided and it will be invoked after the result is generated.
   *
   * @param callback - the callback function to be called after the result is generated
   */
  getRXNV3000(callback: GetTextContentCallback): void

  /**
   * Translates the current drawing into a SMILES representation.
   * This call is asynchronous.
   * A callback function can to be provided and it will be invoked after the result is generated.
   *
   * @param callback - the callback function to be called after the result is generated
   */
  getSMILES(callback: GetTextContentCallback): void

  /**
   * Translates the current drawing into a SVG representation.
   *
   * @param options - Optional image options for getting SVG information
   * @returns a SVG string representing the current drawing
   */
  getSVG(options?: ImageOptions): string

  /**
   * Gets information of the selected fragments on the canvas which contains CDXML string and preview PNG picture.
   *
   * @param options - Optional the options for getting fragments information
   */
  getSelectedFragmentsInfo(
    options?: GetFragmentsInfoOptions,
  ): Array<FragmentInfo>

  /**
   * Returns the current version of ChemDraw as a string
   *
   * @returns the current version of ChemDraw
   */
  getVersion(): string

  /**
   * Returns true if nothing has been drawn in ChemDraw and false if something has been drawn.
   *
   * @returns true if nothing has been drawn in ChemDraw and false if something has been drawn
   */
  isBlankStructure(): boolean

  /**
   * Determines if there is any unsaved change.
   *
   * @returns true if there is any unsaved change, otherwise false
   */
  isSaved(): boolean

  /**
   * Auto-number the fragments of the reaction with Roman numeral labels.
   * Any existing labels will be replaced with the new ones
   *
   * @param ids - the array of the fragments to be labelled
   */
  labelFragments(ids: number[]): void

  /**
   * Reads a BASE64 encoded CDX string and loads its contents into ChemDraw.
   * This call is asynchronous.
   * A callback function can to be provided and it will be invoked after the loading is done.
   *
   * @param b64CDX - the CDX base64 encoded string
   * @param callback - function when finish loading
   */
  loadB64CDX(b64CDX: string, callback: LoadDocumentCallback): void

  /**
   * Reads a CDXML string and loads its contents into ChemDraw.
   *
   * @param cdxml - the CDXML string
   */
  loadCDXML(cdxml: string): void

  /**
   * Applies a new configuration into ChemDraw
   *
   * @param config - the configuration json object or json string
   */
  loadConfig(config: string | Configuration): void

  /**
   * Applies a new configuration from remote url into ChemDraw.
   *
   * @param url - the remote configuration file url
   * @param callback - when finished, this function will be called
   */
  loadConfigFromUrl(url: string, callback: ConfigLoadCallback): void

  /**
   * Reads a MOL string and loads its contents into ChemDraw.
   * This call is asynchronous.
   * A callback function can to be provided and it will be invoked after the loading is done.
   *
   * @param mol - the MOL string
   * @param callback - function when finish loading
   */
  loadMOL(mol: string, callback: LoadDocumentCallback): void

  /**
   * Reads a SMILES string and loads its contents into ChemDraw.
   * This call is asynchronous.
   * A callback function can to be provided and it will be invoked after the loading is done.
   *
   * @param smiles - the SMILES string
   * @param callback - function when finish loading
   */
  loadSMILES(smiles: string, callback: LoadDocumentCallback): void

  /**
   * Sets the dirty flag to indicate the canvas is saved and clean.
   */
  markAsSaved(): void

  /**
   * Reads a structure name and returns a CDXML string representing the structure.
   *
   * @param name - the name of the structure to be converted
   * @param callback - the callback function to be called after converting is done
   */
  nameToStructure(name: string, callback: GetTextContentCallback): void

  /**
   * ChemDrawDirectSelection Object, which provides APIs to manage the selected objects on the canvas.
   */
  get selection(): ChemDrawDirectSelection

  /**
   * Sets ChemDraw JS canvas size.
   *
   * @param size - the new canvas size
   * @param options - Optional the options to configure the canvas size
   */
  setCanvasSize(size: Size, options?: SetCanvasSizeOptions): void

  /**
   * Sets a callback function which will be invoked when user makes any change on the canvas.
   *
   * @param handler - the callback function
   */
  setContentChangedHandler(handler: ContentChangedHandler): void

  /**
   * Sets the document name to the resulting CDXML.
   *
   * @param name - the document name to set
   */
  setDocumentName(name: string): void

  /**
   * Sets whether the user is able to interact with ChemDraw.
   *
   * @param viewOnly - indicator the ChemDraw JS instance is view only or not
   */
  setViewOnly(viewOnly: boolean): void

  /**
   * Reads a CDXML string and returns the name of the structure.
   *
   * @param cdxml - the CDXML string to be converted
   * @param callback - the callback function to be called after converting is done
   */
  structureToName(cdxml: string, callback: GetTextContentCallback): void
}
