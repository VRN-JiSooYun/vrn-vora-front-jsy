import { onUnmounted, shallowRef } from 'vue'
import type { Observable } from 'rxjs'

export function computedObservable<T, K>(
  observable: Observable<K>,
  refresh: () => T,
) {
  const state = shallowRef<T>(refresh())

  const sub = observable.subscribe(() => {
    state.value = refresh()
  })

  onUnmounted(() => {
    sub.unsubscribe()
  })

  return state
}
