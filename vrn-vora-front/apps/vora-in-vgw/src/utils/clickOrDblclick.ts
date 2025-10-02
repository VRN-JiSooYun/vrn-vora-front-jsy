import type { ObjectDirective } from 'vue'

const clickOrDblClickMap = new WeakMap<HTMLElement, (e: PointerEvent) => void>()
const DefaultTimeout = 200

export const vClickOrDblclick: ObjectDirective<
  HTMLElement,
  {
    click: (e: MouseEvent | PointerEvent) => void
    dblclick: (e: MouseEvent) => void
    timeout?: number
  },
  'stop' | 'prevent'
> = {
  mounted(el, binding) {
    let clickTimeoutId: ReturnType<typeof setTimeout> | null = null
    const handleRawClick = (e: PointerEvent) => {
      if (binding.modifiers.stop) e.stopPropagation()
      if (binding.modifiers.prevent) e.preventDefault()

      if (clickTimeoutId) {
        clearTimeout(clickTimeoutId)
        clickTimeoutId = null
        binding.value.dblclick(e)
      } else {
        clickTimeoutId = setTimeout(() => {
          binding.value.click(e)
          clickTimeoutId = null
        }, binding.value.timeout ?? DefaultTimeout)
      }
    }

    el.addEventListener('click', handleRawClick)
    clickOrDblClickMap.set(el, handleRawClick)
  },

  unmounted(el) {
    el.removeEventListener('click', clickOrDblClickMap.get(el)!)
    clickOrDblClickMap.delete(el)
  },
}
