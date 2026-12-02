import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useNow } from '../hooks/useNow'
import { compareTasksByUrgency, getPanicLevel, panicLevelSeverity } from '../services/panicEngine'
import { messageForTask } from '../services/messageEngine'
import { Countdown } from '../components/countdown/Countdown'
import { ConsequenceWall } from '../components/panic/ConsequenceWall'
import { PanicBadge } from '../components/panic/PanicBadge'
import { TaskCard } from '../components/tasks/TaskCard'
import { PANIC_STYLES } from '../components/panic/panicStyles'
import { formatDeadline } from '../utils/countdown'
import { usePanicNotifications } from '../hooks/usePanicNotifications'

export function Dashboard() {
  const { tasks, settings } = useApp()
  const now = useNow()
  usePanicNotifications(tasks, settings, now)
  const active = tasks.filter((t) => !t.completed)
  const completed = tasks.filter((t) => t.completed)
  const sorted = [...active].sort((a, b) => compareTasksByUrgency(a, b, settings.thresholds, now))
  const hero = sorted[0]

  const critical = active.filter((t) => {
    const l = getPanicLevel(t, settings.thresholds, now)
    return panicLevelSeverity(l) >= panicLevelSeverity('PANIC')
  }).length

  const overdue = active.filter((t) => getPanicLevel(t, settings.thresholds, now) === 'OVERDUE').length

  if (active.length === 0) {
    return <EmptyState />
  }

  const heroLevel = hero ? getPanicLevel(hero, settings.thresholds, now) : 'CALM'
  const heroGlow = PANIC_STYLES[heroLevel].glow

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-zinc-50">Dashboard</h1>
        <p className="text-sm text-panic-muted">Reality check, live.</p>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Active" value={active.length} />
        <Stat label="Critical" value={critical} danger={critical > 0} />
        <Stat label="Completed" value={completed.length} />
        <Stat label="Overdue" value={overdue} danger={overdue > 0} />
      </div>

      {hero && (
        <section className={`rounded-xl border border-panic-border bg-panic-surface p-6 ${heroGlow}`}>
          <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-panic-muted">Most urgent</p>
              <h2 className="mt-1 text-xl font-bold text-zinc-50">{hero.title}</h2>
              <p className="mt-1 text-sm text-panic-muted">{formatDeadline(hero.deadlineAt)}</p>
            </div>
            <PanicBadge level={heroLevel} large />
          </div>
          <Countdown deadlineAt={hero.deadlineAt} now={now} size="hero" />
          <p className="mt-4 border-l-2 border-red-700 pl-3 text-sm italic text-zinc-300" aria-live="polite">
            {messageForTask(hero, settings, now)}
          </p>
          <div className="mt-4">
            <ConsequenceWall consequences={hero.consequences} />
          </div>
          <Link
            to={`/deadlines/${hero.id}`}
            className="mt-4 inline-block text-sm font-medium text-red-400 hover:text-red-300"
          >
            Open task →
          </Link>
        </section>
      )}

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-widest text-panic-muted">Up next</h2>
        <div className="space-y-3">
          {sorted.slice(1, 6).map((t) => (
            <TaskCard key={t.id} task={t} settings={settings} now={now} />
          ))}
        </div>
      </section>
    </div>
  )
}

function Stat({ label, value, danger }: { label: string; value: number; danger?: boolean }) {
  return (
    <div className="rounded-lg border border-panic-border bg-panic-surface p-3">
      <p className="text-xs text-panic-muted">{label}</p>
      <p className={`text-2xl font-bold tabular-nums ${danger ? 'text-red-400' : 'text-zinc-100'}`}>{value}</p>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <h1 className="text-2xl font-bold text-zinc-100">Nothing is on fire. For once.</h1>
      <p className="mt-2 text-panic-muted">That won&apos;t last. Add a deadline before comfort becomes denial.</p>
      <Link
        to="/deadlines/new"
        className="mt-6 inline-flex items-center gap-2 rounded bg-panic-red px-4 py-2 text-sm font-semibold text-white hover:bg-panic-red-glow"
      >
        <Plus className="size-4" />
        Add deadline
      </Link>
    </div>
  )
}
