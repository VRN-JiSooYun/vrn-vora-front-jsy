import type { ObjectDirective } from 'vue'

const clickOrDblClickMap = new WeakMap<HTMLElement, (e: PointerEvent) => void>()
const clickOrDblClickBindingMap = new WeakMap<
  HTMLElement,
  {
    value: {
      click: (e: PointerEvent) => void
      dblclick: (e: PointerEvent) => void
      timeout?: number
    }
    modifiers: Record<string, boolean>
  }
>()
const DefaultTimeout = 180

export const vClickOrDblclick: ObjectDirective<
  HTMLElement,
  {
    click: (e: PointerEvent) => void
    dblclick: (e: PointerEvent) => void
    timeout?: number
  },
  'stop' | 'prevent'
> = {
  mounted(el, binding) {
    clickOrDblClickBindingMap.set(el, {
      value: binding.value,
      modifiers: binding.modifiers,
    })

    let clickTimeoutId: ReturnType<typeof setTimeout> | null = null
    const handleRawClick = (e: PointerEvent) => {
      const current = clickOrDblClickBindingMap.get(el)
      if (current == null) return

      if (current.modifiers.stop) e.stopPropagation()
      if (current.modifiers.prevent) e.preventDefault()

      if (clickTimeoutId) {
        clearTimeout(clickTimeoutId)
        clickTimeoutId = null
        current.value.dblclick(e)
      } else {
        const onClick = current.value.click
        const timeout = current.value.timeout ?? DefaultTimeout
        clickTimeoutId = setTimeout(() => {
          onClick(e)
          clickTimeoutId = null
        }, timeout)
      }
    }

    el.addEventListener('click', handleRawClick)
    clickOrDblClickMap.set(el, handleRawClick)
  },

  updated(el, binding) {
    clickOrDblClickBindingMap.set(el, {
      value: binding.value,
      modifiers: binding.modifiers,
    })
  },

  unmounted(el) {
    el.removeEventListener('click', clickOrDblClickMap.get(el)!)
    clickOrDblClickMap.delete(el)
    clickOrDblClickBindingMap.delete(el)
  },
}
