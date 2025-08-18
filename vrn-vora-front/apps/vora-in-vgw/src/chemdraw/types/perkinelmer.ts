import type { AttachOptions } from './JSONStructures'

export type Perkinelmer = {
  // ChemdrawWeb: unknown
  // ChemdrawWebParams: unknown
  /**
   * The singleton global object to manage ChemDraw JS instances
   */
  ChemdrawWebManager: {
    /**
     * Creates a new ChemDraw JS tool and attaches it to the specified DOM node.
     * The attach function may be used to attach several instances of ChemDraw to the DOM and may be called at any time.
     * The ChemDraw instance cannot be used immediately once this functions returns.
     * A callback function can be specified in the input JSON object.
     * Then it can be called after the instance becomes available. Please refer to the Developers Guide for details.
     */
    attach: (options: AttachOptions) => void
  }
  /**
   * The data formarts used to specify the type of data as used by the dataFormat field in the attach options
   */
  DataFormats: {
    /**
     * Base64 encoded CDX format data
     */
    B64CDX: string
    /**
     * CDXML format data
     */
    CDXML: string
    /**
     * MolFile format data
     */
    MOLFILE: string
    /**
     * SMILES format data
     */
    SMILES: string
  }
}
