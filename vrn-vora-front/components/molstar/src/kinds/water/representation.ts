import type { ReprBuilderReturn } from '../common/representation'

export function waterDefaultRepr(params: ReprBuilderReturn) {
  return {
    type: 'ball-and-stick',
    typeParams: {
      ...params.typeParams,
      alpha: 1,
    },
    color: params.color,
    colorParams: {
      carbonColor: { name: 'element-symbol', params: {} },
      ...params.globalColorParams,
    },
  } as const
}
