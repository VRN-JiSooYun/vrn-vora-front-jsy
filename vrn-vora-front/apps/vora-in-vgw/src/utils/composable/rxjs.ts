import { map, type Observable } from 'rxjs'
import { useObservable } from '@vueuse/rxjs'

export function computedObservable<T, K>(
  observable: Observable<K>,
  refresh: () => T,
) {
  return useObservable(observable.pipe(map(refresh)), {
    initialValue: refresh(),
  })
}
