import { getMsRemaining } from '../../services/panicEngine'
import { pad2, splitCountdown } from '../../utils/countdown'

interface CountdownProps {
  deadlineAt: number
  now: number
  completed?: boolean
  size?: 'hero' | 'compact'
}

export function Countdown({ deadlineAt, now, completed, size = 'compact' }: CountdownProps) {
  if (completed) {
    return (
      <p className={size === 'hero' ? 'text-2xl font-mono text-emerald-400' : 'font-mono text-sm text-zinc-500'}>
        STOPPED
      </p>
    )
  }

  const parts = splitCountdown(getMsRemaining(deadlineAt, now))
  const hero = size === 'hero'

  const unitClass = hero
    ? 'text-3xl font-mono font-bold tabular-nums sm:text-5xl'
    : 'text-lg font-mono font-semibold tabular-nums'
  const labelClass = hero ? 'text-[10px] uppercase tracking-widest text-zinc-500 sm:text-xs' : 'text-[9px] uppercase text-zinc-600'

  const showDays = parts.days > 0 || hero

  return (
    <div
      className={`flex flex-wrap items-end gap-x-3 gap-y-1 ${parts.isOverdue ? 'text-red-400' : 'text-zinc-100'}`}
      aria-live="polite"
    >
      {parts.isOverdue && <span className={`${labelClass} mb-1 w-full text-red-500`}>overdue by</span>}
      {showDays && (
        <div className="text-center">
          <div className={unitClass}>{pad2(parts.days)}</div>
          <div className={labelClass}>days</div>
        </div>
      )}
      {showDays && <span className={`${hero ? 'text-3xl' : 'text-lg'} text-zinc-600 pb-1`}>:</span>}
      <div className="text-center">
        <div className={unitClass}>{pad2(parts.hours)}</div>
        <div className={labelClass}>hrs</div>
      </div>
      <span className={`${hero ? 'text-3xl' : 'text-lg'} text-zinc-600 pb-1`}>:</span>
      <div className="text-center">
        <div className={unitClass}>{pad2(parts.minutes)}</div>
        <div className={labelClass}>min</div>
      </div>
      <span className={`${hero ? 'text-3xl' : 'text-lg'} text-zinc-600 pb-1`}>:</span>
      <div className="text-center">
        <div className={`${unitClass} ${!showDays ? 'text-panic-red' : ''}`}>{pad2(parts.seconds)}</div>
        <div className={labelClass}>sec</div>
      </div>
    </div>
  )
}
