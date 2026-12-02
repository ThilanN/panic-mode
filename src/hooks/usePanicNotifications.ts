import { useEffect, useRef } from 'react'
import type { AppSettings, Task } from '../types'
import { getPanicLevel, PANIC_LEVEL_LABELS } from '../services/panicEngine'

export function usePanicNotifications(
  tasks: Task[],
  settings: AppSettings,
  now: number,
): void {
  const prevLevels = useRef<Map<string, string>>(new Map())

  useEffect(() => {
    if (!settings.notifications || typeof Notification === 'undefined') return
    if (Notification.permission === 'default') {
      void Notification.requestPermission()
    }
    if (Notification.permission !== 'granted') return

    for (const task of tasks) {
      if (task.completed) continue
      const level = getPanicLevel(task, settings.thresholds, now)
      const prev = prevLevels.current.get(task.id)
      if (prev && prev !== level) {
        new Notification(`PANIC MODE — ${PANIC_LEVEL_LABELS[level]}`, {
          body: `${task.title}: urgency just shifted.`,
          tag: `panic-${task.id}`,
        })
      }
      prevLevels.current.set(task.id, level)
    }
  }, [tasks, settings, now])
}
