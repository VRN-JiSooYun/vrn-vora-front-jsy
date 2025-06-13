import { ref } from 'vue'

export function useResize(
  target: {
    get value(): number
    set value(value: number)
  },
  options?: {
    min?: number
    max?: number
  },
) {
  const size = ref(target.value)

  const handleResize = (diff: number) => {
    const next = target.value - diff

    if (next > 0) {
      if (options?.min != null && next < options.min) {
        size.value = options.min
      } else if (options?.max != null && next > options.max) {
        size.value = options.max
      } else {
        size.value = next
      }
    } else {
      size.value = 0
    }
  }

  const handleResizeEnd = () => {
    target.value = size.value
  }

  return {
    size,
    handleResize,
    handleResizeEnd,
  }
}
