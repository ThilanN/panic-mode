import type { LucideIcon } from 'lucide-react'
import {
  AlertCircle,
  CheckCircle2,
  Coffee,
  Flame,
  Skull,
  Timer,
  TriangleAlert,
} from 'lucide-react'
import type { PanicLevel } from '../../types'

export const PANIC_STYLES: Record<
  PanicLevel,
  { badge: string; glow: string; icon: LucideIcon }
> = {
  CALM: {
    badge: 'bg-zinc-800 text-zinc-300 border-zinc-700',
    glow: '',
    icon: Coffee,
  },
  CONCERNED: {
    badge: 'bg-amber-950 text-amber-400 border-amber-800',
    glow: '',
    icon: AlertCircle,
  },
  WARNING: {
    badge: 'bg-orange-950 text-orange-400 border-orange-800',
    glow: '',
    icon: TriangleAlert,
  },
  PANIC: {
    badge: 'bg-red-950 text-red-400 border-red-800',
    glow: 'shadow-[0_0_24px_rgba(225,29,72,0.25)]',
    icon: Flame,
  },
  DOOMSDAY: {
    badge: 'bg-red-600/20 text-red-300 border-red-500 animate-pulse-red',
    glow: 'shadow-[0_0_32px_rgba(225,29,72,0.45)]',
    icon: Skull,
  },
  OVERDUE: {
    badge: 'bg-red-950 text-red-200 border-red-900',
    glow: '',
    icon: Timer,
  },
  COMPLETED: {
    badge: 'bg-emerald-950 text-emerald-400 border-emerald-800',
    glow: '',
    icon: CheckCircle2,
  },
}
