import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useContextMenuStore = defineStore('contextmenu', () => {
  const contextmenuId = ref(0)

  function requestId() {
    return (contextmenuId.value += 1)
  }

  function close(id: typeof contextmenuId.value) {
    if (contextmenuId.value === id) contextmenuId.value++
  }

  function useIsCurrentId(id: number) {
    return computed(() => contextmenuId.value === id)
  }

  return {
    requestId,
    close,
    useIsCurrentId,
  }
})
