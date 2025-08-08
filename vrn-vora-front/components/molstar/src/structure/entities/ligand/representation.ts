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

export const LigandStickOnlyProps: StructureRepresentationBuiltInProps = {
  type: 'ball-and-stick',
  size: 'uniform',
  sizeParams: {},
  typeParams: {
    ignoreHydrogens: false,
    ignoreHydrogensVariant: 'all',
    ignoreLight: false,
    quality: 'highest', // TODO: use RenderingQuality type
    sizeAspectRatio: 1,
    // default value is 0.15
    sizeFactor: 0.2,
  },
  color: undefined,
  colorParams: {},
}
