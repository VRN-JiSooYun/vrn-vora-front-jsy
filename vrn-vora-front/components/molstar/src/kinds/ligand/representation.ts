import type { ReprBuilderReturn } from '../common/representation'

export function ligandDefaultRepr(params: ReprBuilderReturn) {
  return {
    type: 'ball-and-stick',
    typeParams: params.typeParams,
    color: params.color,
    colorParams: params.ballAndStickColor,
  } as const
}
