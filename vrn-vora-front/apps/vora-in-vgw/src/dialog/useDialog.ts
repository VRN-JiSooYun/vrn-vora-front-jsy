import { ref } from 'vue'
import { useConfirmDialog } from '@vueuse/core'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function useDialog<RevealData = any, ConfirmData = any, CancelData = any>() {
  const isRevealed = ref(false)
  const dialog = useConfirmDialog<RevealData, ConfirmData, CancelData>(
    isRevealed,
  )
  function close() {
    isRevealed.value = false
  }

  return {
    ...dialog,
    close,
  }
}

export { useDialog }
