import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'

export const IonSpacefillProps: StructureRepresentationBuiltInProps = {
  type: 'spacefill',
  typeParams: {
    ignoreHydrogens: false,
    ignoreHydrogensVariant: 'all',
    ignoreLight: false,
    quality: 'highest', // TODO: use RenderingQuality type
  },
  color: undefined,
  colorParams: {
    carbonColor: { name: 'element-symbol', params: {} },
  },
}
