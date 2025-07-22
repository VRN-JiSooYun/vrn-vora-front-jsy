import type { ReprBuilderReturn } from '../common/representation'

export function proteinDefaultRepr(params: ReprBuilderReturn) {
  return {
    type: 'cartoon',
    typeParams: params.typeParams,
    color: params.symmetryColor,
    colorParams: params.symmetryColorParams,
  } as const
}
