import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'

export const LigandBallAndStickProps: StructureRepresentationBuiltInProps = {
  type: 'ball-and-stick',
  typeParams: {
    ignoreHydrogens: false,
    ignoreHydrogensVariant: 'all',
    ignoreLight: false,
    quality: 'highest', // TODO: use RenderingQuality type
  },
  color: undefined,
  colorParams: {},
}
