import { MESSAGES, hashSeed } from '../data/messages'
import type { AppSettings, PanicLevel, Task } from '../types'
import { getPanicLevel } from './panicEngine'

export function pickMessage(
  level: PanicLevel,
  settings: AppSettings,
  seed = '',
): string {
  const pool = MESSAGES.filter((m) => {
    if (m.level !== 'any' && m.level !== level) return false
    if (!settings.enableHumour && m.category === 'humour') return false
    if (!settings.enableAggressive && m.category === 'pressure') return false
    if (settings.personality !== 'all' && m.personality !== 'all' && m.personality !== settings.personality) {
      return false
    }
    return true
  })

  const fallback = pool.length > 0 ? pool : MESSAGES.filter((m) => m.level === level || m.level === 'any')
  const list = fallback.length > 0 ? fallback : MESSAGES
  const idx = hashSeed(`${level}:${seed}`) % list.length
  return list[idx]?.text ?? 'Time is passing. You are still here.'
}

export function messageForTask(task: Task, settings: AppSettings, now = Date.now()): string {
  const level = getPanicLevel(task, settings.thresholds, now)
  return pickMessage(level, settings, task.id)
}
