import { PANIC_LEVEL_LABELS } from '../../services/panicEngine'
import type { PanicLevel } from '../../types'
import { PANIC_STYLES } from './panicStyles'

export function PanicBadge({ level, large }: { level: PanicLevel; large?: boolean }) {
  const { badge, icon: Icon } = PANIC_STYLES[level]
  return (
    <span
      className={`inline-flex items-center gap-1.5 border font-semibold uppercase tracking-wide ${badge} ${
        large ? 'rounded-md px-3 py-1.5 text-sm' : 'rounded px-2 py-0.5 text-xs'
      }`}
    >
      <Icon className={large ? 'size-4' : 'size-3'} aria-hidden />
      {PANIC_LEVEL_LABELS[level]}
    </span>
  )
}
