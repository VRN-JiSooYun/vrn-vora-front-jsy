import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'

export const ProteinCartoonProps: StructureRepresentationBuiltInProps = {
  type: 'cartoon',
  typeParams: {
    radialSegments: 10,
    ignoreHydrogens: false,
    ignoreHydrogensVariant: 'all',
    ignoreLight: false,
    quality: 'highest', // TODO: use RenderingQuality type
  },
}
// ,
// sizeFactor: 1,
// visuals: [
//   'polymer-trace',
//   //  'polymer-gap',
//   'nucleotide-ring',
//   'nucleotide-atomic-ring-fill',
//   'nucleotide-atomic-bond',
//   'nucleotide-atomic-element',
// ],
