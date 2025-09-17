import { defineStore } from 'pinia'
import { computed, ref, watchEffect } from 'vue'

type Notification =
  | {
      type: 'info' | 'success' | 'warning' | 'error'
      id: string
      service: string
      title: string
      detail?: string
      timestamp: Date
      duration: number // in milliseconds,
      action?: () => unknown
    }
  | {
      type: 'progress'
      id: string
      service: string
      title: string
      detail?: string
      progress: number // 0 to 100 || Infinity
      timestamp: Date

      // just for typescript easy
      duration?: undefined
      action?: undefined
    }

export const useNotificationStore = defineStore('notification', () => {
  let notificationId = 0
  const progresses = ref<Notification[]>([])
  const notifications = ref<Notification[]>([])

  const notisForRead = computed(() => [
    ...progresses.value,
    ...notifications.value,
  ])

  function push(
    notification:
      | {
          type: 'info' | 'success' | 'warning' | 'error'
          service: Notification['service']
          title: Notification['title']
          detail?: Notification['detail']
          duration?: number
          action?: () => unknown
        }
      | {
          type: 'progress'
          service: Notification['service']
          title: Notification['title']
          detail?: Notification['detail']
          progress: number // 0 to 100 || Infinity

          // just for typescript easy
          duration?: never
        },
  ) {
    const id = `${notificationId++}`
    const timestamp = new Date()

    if (notification.type === 'progress') {
      progresses.value.push({
        ...notification,
        id,
        timestamp,
      })
    } else {
      notifications.value.push({
        ...notification,
        id,
        timestamp,
        duration: notification.duration ?? 3000,
      })
    }

    return id
  }

  function remove(id: string) {
    progresses.value = progresses.value.filter((n) => n.id !== id)
    notifications.value = notifications.value.filter((n) => n.id !== id)
  }

  let animationFrameId: ReturnType<typeof requestAnimationFrame> | undefined =
    undefined

  watchEffect(() => {
    if (progresses.value.length === 0 && notifications.value.length === 0) {
      if (typeof animationFrameId === 'number')
        cancelAnimationFrame(animationFrameId)
      animationFrameId = undefined
      return
    }
    if (animationFrameId == null) {
      function refresh() {
        const now = Date.now()

        progresses.value = progresses.value
          .filter((n) => n.type === 'progress')
          .filter((n) =>
            Number.isFinite(n.progress) ? n.progress < 100 : true,
          )

        notifications.value = notifications.value
          .filter((n) => n.type !== 'progress')
          .filter((n) => now - n.timestamp.getTime() < n.duration)

        animationFrameId = requestAnimationFrame(refresh)
      }

      refresh()
    }
  })

  return {
    notifications: notisForRead,
    push,
    remove,
  }
})
