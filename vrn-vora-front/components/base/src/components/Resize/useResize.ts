import { ref } from 'vue'

export function useResize(target: {
  get value(): number
  set value(value: number)
}) {
  const size = ref(target.value)

  const handleResize = (diff: number) => {
    const next = target.value - diff
    size.value = next > 0 ? next : 0
  }

  const handleResizeEnd = () => {
    target.value = size.value
  }

  return {
    size: size,
    handleResize,
    handleResizeEnd,
  }
}
