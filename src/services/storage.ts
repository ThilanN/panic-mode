import type { AppSettings, Task } from '../types'
import { DEFAULT_SETTINGS } from '../types'

const TASKS_KEY = 'panic-mode:tasks'
const SETTINGS_KEY = 'panic-mode:settings'

function safeParse<T>(raw: string | null, fallback: T): T {
  if (raw == null) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    console.warn('[panic-mode] Corrupt localStorage entry, using defaults')
    return fallback
  }
}

export function loadTasks(): Task[] {
  try {
    return safeParse<Task[]>(localStorage.getItem(TASKS_KEY), [])
  } catch {
    console.warn('[panic-mode] Could not read tasks from localStorage')
    return []
  }
}

export function saveTasks(tasks: Task[]): boolean {
  try {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
    return true
  } catch (e) {
    console.error('[panic-mode] Failed to save tasks', e)
    return false
  }
}

export function loadSettings(): AppSettings {
  try {
    const parsed = safeParse<Partial<AppSettings>>(localStorage.getItem(SETTINGS_KEY), {})
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      thresholds: {
        ...DEFAULT_SETTINGS.thresholds,
        ...parsed.thresholds,
      },
    }
  } catch {
    return { ...DEFAULT_SETTINGS }
  }
}

export function saveSettings(settings: AppSettings): boolean {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    return true
  } catch (e) {
    console.error('[panic-mode] Failed to save settings', e)
    return false
  }
}

export function createTaskId(): string {
  return crypto.randomUUID()
}
