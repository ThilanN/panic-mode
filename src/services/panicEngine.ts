import type { PanicLevel, PanicThresholds, Task } from '../types'
import { DEFAULT_THRESHOLDS } from '../types'

export function getMsRemaining(deadlineAt: number, now = Date.now()): number {
  return deadlineAt - now
}

export function getHoursRemaining(deadlineAt: number, now = Date.now()): number {
  return getMsRemaining(deadlineAt, now) / (1000 * 60 * 60)
}

export function getPanicLevel(
  task: Pick<Task, 'deadlineAt' | 'completed'>,
  thresholds: PanicThresholds = DEFAULT_THRESHOLDS,
  now = Date.now(),
): PanicLevel {
  if (task.completed) return 'COMPLETED'

  const msRemaining = getMsRemaining(task.deadlineAt, now)
  if (msRemaining < 0) return 'OVERDUE'

  const hours = msRemaining / (1000 * 60 * 60)
  if (hours > thresholds.calm) return 'CALM'
  if (hours > thresholds.concerned) return 'CONCERNED'
  if (hours > thresholds.warning) return 'WARNING'
  if (hours > thresholds.panic) return 'PANIC'
  return 'DOOMSDAY'
}

export function getPanicLevelForDeadline(
  deadlineAt: number,
  completed: boolean,
  thresholds: PanicThresholds = DEFAULT_THRESHOLDS,
  now = Date.now(),
): PanicLevel {
  return getPanicLevel({ deadlineAt, completed }, thresholds, now)
}

export function panicLevelSeverity(level: PanicLevel): number {
  const order: Record<PanicLevel, number> = {
    COMPLETED: 0,
    CALM: 1,
    CONCERNED: 2,
    WARNING: 3,
    PANIC: 4,
    DOOMSDAY: 5,
    OVERDUE: 6,
  }
  return order[level]
}

export function compareTasksByUrgency(
  a: Task,
  b: Task,
  thresholds: PanicThresholds,
  now = Date.now(),
): number {
  if (a.completed && !b.completed) return 1
  if (!a.completed && b.completed) return -1
  if (a.completed && b.completed) {
    return (b.completedAt ?? 0) - (a.completedAt ?? 0)
  }
  const sevA = panicLevelSeverity(getPanicLevel(a, thresholds, now))
  const sevB = panicLevelSeverity(getPanicLevel(b, thresholds, now))
  if (sevB !== sevA) return sevB - sevA
  return a.deadlineAt - b.deadlineAt
}

export const PANIC_LEVEL_LABELS: Record<PanicLevel, string> = {
  CALM: 'Calm',
  CONCERNED: 'Concerned',
  WARNING: 'Warning',
  PANIC: 'Panic',
  DOOMSDAY: 'Doomsday',
  OVERDUE: 'Overdue',
  COMPLETED: 'Done',
}
