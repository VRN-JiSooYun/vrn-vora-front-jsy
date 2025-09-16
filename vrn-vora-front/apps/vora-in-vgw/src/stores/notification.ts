import { defineStore } from 'pinia'
import { ref, useId, watchEffect } from 'vue'

type Notification = {
  id: string
  service: string
  type: 'info' | 'success' | 'warning' | 'error'
  title: string
  detail?: string
  timestamp: Date // in milliseconds
  duration: number // in milliseconds,
  action?: () => unknown
}

export const useNotificationStore = defineStore('notification', () => {
  const notifications = ref<Notification[]>([])

  function push(notification: {
    service: Notification['service']
    type: Notification['type']
    title: Notification['title']
    detail?: Notification['detail']
    duration?: number
    action?: Notification['action']
  }) {
    const id = useId()
    notifications.value.push({
      ...notification,
      id,
      timestamp: new Date(),
      duration: notification.duration ?? 3000,
    })
    return id
  }

  function remove(id: string) {
    notifications.value = notifications.value.filter((n) => n.id !== id)
  }

  let animationFrameId: ReturnType<typeof requestAnimationFrame> | undefined =
    undefined
  watchEffect(() => {
    if (notifications.value.length === 0) {
      if (typeof animationFrameId === 'number')
        cancelAnimationFrame(animationFrameId)
      animationFrameId = undefined
      return
    }
    if (animationFrameId == null) {
      function refresh() {
        const now = Date.now()
        notifications.value = notifications.value.filter(
          (n) => now - n.timestamp.getTime() < n.duration,
        )
        animationFrameId = requestAnimationFrame(refresh)
      }
      refresh()
    }
  })

  return { notifications, push, remove }
})
