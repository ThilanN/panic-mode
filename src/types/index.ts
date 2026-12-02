export type Importance = 'low' | 'medium' | 'high'

export type PanicLevel =
  | 'CALM'
  | 'CONCERNED'
  | 'WARNING'
  | 'PANIC'
  | 'DOOMSDAY'
  | 'OVERDUE'
  | 'COMPLETED'

export type MessageCategory = 'honesty' | 'humour' | 'pressure'

export type Personality = 'brutal' | 'sarcastic' | 'clinical' | 'all'

export interface PanicThresholds {
  calm: number
  concerned: number
  warning: number
  panic: number
}

export const DEFAULT_THRESHOLDS: PanicThresholds = {
  calm: 72,
  concerned: 24,
  warning: 6,
  panic: 1,
}

export interface Task {
  id: string
  title: string
  description?: string
  deadlineAt: number
  importance: Importance
  consequences: string
  progress?: string
  completed: boolean
  completedAt?: number
  createdAt: number
}

export interface AppSettings {
  thresholds: PanicThresholds
  enableHumour: boolean
  enableAggressive: boolean
  personality: Personality
  notifications: boolean
}

export const DEFAULT_SETTINGS: AppSettings = {
  thresholds: { ...DEFAULT_THRESHOLDS },
  enableHumour: true,
  enableAggressive: true,
  personality: 'all',
  notifications: false,
}

export interface CountdownParts {
  totalMs: number
  days: number
  hours: number
  minutes: number
  seconds: number
  isOverdue: boolean
}
