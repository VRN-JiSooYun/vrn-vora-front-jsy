import { shallowRef } from 'vue'
import { defineStore } from 'pinia'
import { useLocalStorage } from '@vueuse/core'
import type { VoraMolstarController } from '../../../../components/molstar/dist/VoraMolstarController'

type Recent =
  | [type: 'minkyspick', category: string, detail: string]
  | [type: 'rcsb', code: string]

export const useVMC = defineStore('voramolstar', () => {
  const vmcRef = shallowRef<VoraMolstarController>()

  const recents = useLocalStorage<Recent[]>('VGW_VORA_RECENTS', [])

  function setVmc(vmc: VoraMolstarController) {
    vmcRef.value = vmc

    if (import.meta.env.DEV) {
      // @ts-expect-error for debugging purpose
      window.vmc = vmc
      // @ts-expect-error for debugging purpose
      window.plugin = vmc.plugin
    }
  }

  function addRecent(recent: Recent) {
    const existingIndex = recents.value.findIndex(
      (r: unknown) => JSON.stringify(r) === JSON.stringify(recent),
    )
    // 있으면 지운다
    if (existingIndex !== -1) recents.value.splice(existingIndex, 1)

    // 맨 앞에 추가한다
    recents.value.unshift(recent)

    // 최근 5개만 유지한다
    if (recents.value.length > 5) recents.value.pop()
  }

  async function addData(file: File, recent?: Recent): Promise<void>
  async function addData(url: string, recent?: Recent): Promise<void>
  async function addData(
    resource: File | string,
    recent?: Recent,
  ): Promise<void> {
    const vmc = vmcRef.value
    if (vmc == null) {
      console.error('Plugin is not initialized.')
      return
    }

    if (resource instanceof File) {
      await vmc.managers.structure.addDataFromFile(resource)
    } else {
      await vmc.managers.structure.addDataFromUrl(resource)
    }

    if (recent) addRecent(recent)
  }

  return { vmc: vmcRef, setVmc, addData, recents }
})
