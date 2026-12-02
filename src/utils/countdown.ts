import type { CountdownParts } from '../types'

export function splitCountdown(totalMs: number): CountdownParts {
  const isOverdue = totalMs < 0
  const abs = Math.abs(totalMs)
  const seconds = Math.floor(abs / 1000) % 60
  const minutes = Math.floor(abs / (1000 * 60)) % 60
  const hours = Math.floor(abs / (1000 * 60 * 60)) % 24
  const days = Math.floor(abs / (1000 * 60 * 60 * 24))

  return { totalMs, days, hours, minutes, seconds, isOverdue }
}

export function pad2(n: number): string {
  return n.toString().padStart(2, '0')
}

export function toDatetimeLocalValue(timestamp: number): string {
  const d = new Date(timestamp)
  const offset = d.getTimezoneOffset()
  const local = new Date(d.getTime() - offset * 60 * 1000)
  return local.toISOString().slice(0, 16)
}

export function fromDatetimeLocalValue(value: string): number {
  return new Date(value).getTime()
}

export function formatDeadline(timestamp: number): string {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(timestamp))
}
