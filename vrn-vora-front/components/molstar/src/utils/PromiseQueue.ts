import { Subject } from 'rxjs'

type AsyncFunction = (...args: unknown[]) => Promise<unknown>

const AbortSignal = async () => {}

export class PromiseQueue {
  #running = false
  #queue: AsyncFunction[] = []
  #signal = new Subject<{ fn: AsyncFunction; result: unknown }>()

  clear() {
    this.#queue = []
    this.#signal.next({ fn: AbortSignal, result: null })
  }

  async enqueue<T>(fn: (...args: unknown[]) => Promise<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      const sub = this.#signal.subscribe(({ fn: signalFn, result }) => {
        if (signalFn === fn) {
          sub.unsubscribe()
          resolve(result as T)
        } else if (signalFn === AbortSignal) {
          sub.unsubscribe()
          reject()
        }
      })

      this.#queue.push(fn)
      if (this.#queue.length > 0 && !this.#running) this.#startConsuming()
    })
  }

  async #startConsuming() {
    this.#running = true

    while (this.#queue.length > 0) {
      const fn = this.#queue.shift()
      if (!fn) continue

      const result = await fn()
      this.#signal.next({ fn, result })
    }

    this.#running = false
  }
}
