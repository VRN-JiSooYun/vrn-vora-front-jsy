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

  function checkAndRequestNotificationPermission() {
    function warnWhenPermissionDenied() {
      push({
        type: 'warning',
        service: 'system',
        title: 'Notification permission denied',
        detail:
          'You have denied notification permission. You will not receive updates from VORA. You can change this in your browser settings.',
        duration: 10000,
      })
    }

    if (Notification.permission === 'default') {
      const id = push({
        service: 'system',
        type: 'info',
        title: 'Click here to enable notifications',
        detail:
          'Please allow notifications to receive updates about VORA on your system.',
        duration: 30000,
        action: async () => {
          remove(id)
          const permission = await Notification.requestPermission()
          if (permission === 'granted') {
            new Notification('Thank you for enabling notifications!', {
              body: 'You can now receive updates from VORA.',
            })
            push({
              service: 'system',
              type: 'success',
              title: 'Notification permission granted',
              detail: 'You can now receive updates from VORA.',
            })
          } else if (permission === 'denied') {
            warnWhenPermissionDenied()
          }
        },
      })
    } else if (Notification.permission === 'denied') {
      warnWhenPermissionDenied()
    }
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
    checkAndRequestNotificationPermission,
  }
})
