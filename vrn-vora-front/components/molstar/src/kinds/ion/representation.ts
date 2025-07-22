import type { ReprBuilderReturn } from '../common/representation'

export function ionDefaultRepr(params: ReprBuilderReturn) {
  return {
    type: 'spacefill',
    typeParams: params.typeParams,
    color: params.color,
    colorParams: {
      carbonColor: { name: 'element-symbol', params: {} },
      ...params.globalColorParams,
    },
  } as const
}
