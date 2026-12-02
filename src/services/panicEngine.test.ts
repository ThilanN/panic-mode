import { describe, expect, it } from 'vitest'
import { getPanicLevel, getMsRemaining } from './panicEngine'
import { DEFAULT_THRESHOLDS } from '../types'

const HOUR = 1000 * 60 * 60

describe('getMsRemaining', () => {
  it('returns positive when deadline is in the future', () => {
    const now = 1_000_000
    expect(getMsRemaining(now + 5000, now)).toBe(5000)
  })

  it('returns negative when overdue', () => {
    const now = 1_000_000
    expect(getMsRemaining(now - 1, now)).toBe(-1)
  })
})

describe('getPanicLevel', () => {
  const now = Date.parse('2025-06-01T12:00:00Z')

  it('returns COMPLETED for completed tasks even past deadline', () => {
    const level = getPanicLevel(
      { deadlineAt: now - HOUR, completed: true },
      DEFAULT_THRESHOLDS,
      now,
    )
    expect(level).toBe('COMPLETED')
  })

  it('returns OVERDUE when past deadline and not completed', () => {
    expect(
      getPanicLevel({ deadlineAt: now - 1, completed: false }, DEFAULT_THRESHOLDS, now),
    ).toBe('OVERDUE')
  })

  it('returns CALM when more than 72 hours remain', () => {
    expect(
      getPanicLevel({ deadlineAt: now + 73 * HOUR, completed: false }, DEFAULT_THRESHOLDS, now),
    ).toBe('CALM')
  })

  it('returns CONCERNED between 24 and 72 hours', () => {
    expect(
      getPanicLevel({ deadlineAt: now + 48 * HOUR, completed: false }, DEFAULT_THRESHOLDS, now),
    ).toBe('CONCERNED')
  })

  it('returns WARNING between 6 and 24 hours', () => {
    expect(
      getPanicLevel({ deadlineAt: now + 12 * HOUR, completed: false }, DEFAULT_THRESHOLDS, now),
    ).toBe('WARNING')
  })

  it('returns PANIC between 1 and 6 hours', () => {
    expect(
      getPanicLevel({ deadlineAt: now + 3 * HOUR, completed: false }, DEFAULT_THRESHOLDS, now),
    ).toBe('PANIC')
  })

  it('returns DOOMSDAY under 1 hour', () => {
    expect(
      getPanicLevel({ deadlineAt: now + 30 * 60 * 1000, completed: false }, DEFAULT_THRESHOLDS, now),
    ).toBe('DOOMSDAY')
  })

  it('respects custom thresholds', () => {
    const custom = { calm: 100, concerned: 50, warning: 10, panic: 2 }
    expect(
      getPanicLevel({ deadlineAt: now + 80 * HOUR, completed: false }, custom, now),
    ).toBe('CONCERNED')
  })

  it('boundary: exactly 72h is CONCERNED not CALM', () => {
    expect(
      getPanicLevel({ deadlineAt: now + 72 * HOUR, completed: false }, DEFAULT_THRESHOLDS, now),
    ).toBe('CONCERNED')
  })

  it('boundary: exactly 1h is DOOMSDAY', () => {
    expect(
      getPanicLevel({ deadlineAt: now + 1 * HOUR, completed: false }, DEFAULT_THRESHOLDS, now),
    ).toBe('DOOMSDAY')
  })
})
