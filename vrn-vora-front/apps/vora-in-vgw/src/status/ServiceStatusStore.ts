import { defineStore } from 'pinia'
import { onMounted, onUnmounted, ref } from 'vue'
import { dockingClient } from '../clients/DockingClient'
import { superposeClient } from '../clients/SuperposeClient'
import voraClient from '../clients/VORAClient'

type ServiceStatus = {
  name: string
  isHealthy: boolean
  checkedAt: Date
}

export const useServiceStatusStore = defineStore('serviceStatus', () => {
  const dockingServerHealth = ref<ServiceStatus>()
  const superposeServerHealth = ref<ServiceStatus>()
  const voraServerHealth = ref<ServiceStatus>()

  function checkServicesHealth() {
    dockingClient
      .health()
      .then(() => {
        dockingServerHealth.value = {
          name: 'Docking',
          isHealthy: true,
          checkedAt: new Date(),
        }
      })
      .catch(() => {
        dockingServerHealth.value = {
          name: 'Docking',
          isHealthy: false,
          checkedAt: new Date(),
        }
      })

    superposeClient
      .health()
      .then(() => {
        superposeServerHealth.value = {
          name: 'Superpose',
          isHealthy: true,
          checkedAt: new Date(),
        }
      })
      .catch(() => {
        superposeServerHealth.value = {
          name: 'Superpose',
          isHealthy: false,
          checkedAt: new Date(),
        }
      })

    voraClient
      .health()
      .then(() => {
        voraServerHealth.value = {
          name: 'VORA',
          isHealthy: true,
          checkedAt: new Date(),
        }
      })
      .catch(() => {
        voraServerHealth.value = {
          name: 'VORA',
          isHealthy: false,
          checkedAt: new Date(),
        }
      })
  }

  onMounted(() => {
    checkServicesHealth()
    const id = setInterval(checkServicesHealth, 10000)

    onUnmounted(() => clearInterval(id))
  })

  return { dockingServerHealth, superposeServerHealth, voraServerHealth }
})
