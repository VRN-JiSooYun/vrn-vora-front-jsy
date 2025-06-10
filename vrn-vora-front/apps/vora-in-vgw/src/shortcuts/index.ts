import { useDebounceFn, useEventListener } from '@vueuse/core'
import { useLayoutStateStore } from '../stores/layoutState'

export type Keys = {
  code: string
  ctrl: boolean
  alt: boolean
  shift: boolean
  meta: boolean // Windows key or Command key on Mac
  repeat: boolean
}

export function useGlobalShortcut(switcher: (keys: Keys) => void) {
  const chooseShortcut = useDebounceFn(switcher, 50)
  const { layoutState } = useLayoutStateStore()

  useEventListener(window, 'keydown', (event: KeyboardEvent) => {
    const {
      // Represents a physical key on the keyboard
      // [KeyboardEvent: code property](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/code)
      code,
      ctrlKey,
      altKey,
      shiftKey,
      metaKey,
      repeat,
    } = event

    switch (true) {
      case code === 'F1': // Go to Help Document
      case code === 'F5': // Reload the page
      case code === 'F7': // Enable Caret browsing

      case ctrlKey && code === 'KeyO': // Open a file
      case ctrlKey && code === 'KeyP': // Print
      case ctrlKey && code === 'KeyS': // Save a Document
      case ctrlKey && code === 'KeyJ': // Download
      case ctrlKey && code === 'KeyJ': // Open history
      case ctrlKey && code === 'KeyK': // Start internet searching

      case ctrlKey && shiftKey && code === 'KeyB': // Toggle bookmark bar

      // Working only fullscreen mode
      case ctrlKey && code === 'KeyN': // Create a new tab
      case ctrlKey && code === 'KeyW': // Delete a current tab
        event.preventDefault()
        // console.info('SHORTCUT OVERRIDED: code: ', code, ', repeat:', repeat)
        break

      default:
        break
    }

    const fnKey = [
      'F1',
      'F2',
      // 'F3',
      'F4',
      'F5',
      'F6',
      'F7',
      'F8',
      'F9',
      'F10',
      // 'F11',
      // 'F12'
    ].includes(code)

    if (ctrlKey || shiftKey || altKey || metaKey || fnKey) {
      if (layoutState.activityBar.main.commandCenter.open) {
        // If the command center is open, we don't want to trigger shortcuts
        return
      }

      chooseShortcut({
        code,
        ctrl: ctrlKey,
        alt: altKey,
        shift: shiftKey,
        meta: metaKey,
        repeat,
      })
    }
  })
}
