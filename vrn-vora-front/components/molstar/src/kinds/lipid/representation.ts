import type { ReprBuilderReturn } from '../common/representation'

// TODO
export function lipidDefaultRepr(params: ReprBuilderReturn) {
  return {
    type: 'ball-and-stick',
    typeParams: params.typeParams,
    color: params.color,
    colorParams: params.ballAndStickColor,
  } as const
}
