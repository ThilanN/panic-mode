import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useNow } from '../hooks/useNow'
import { compareTasksByUrgency } from '../services/panicEngine'
import { TaskCard } from '../components/tasks/TaskCard'

export function Deadlines() {
  const { tasks, settings } = useApp()
  const now = useNow()
  const active = [...tasks.filter((t) => !t.completed)].sort((a, b) =>
    compareTasksByUrgency(a, b, settings.thresholds, now),
  )

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">All deadlines</h1>
          <p className="text-sm text-panic-muted">{active.length} still counting down.</p>
        </div>
        <Link
          to="/deadlines/new"
          className="inline-flex items-center gap-2 rounded bg-panic-red px-3 py-2 text-sm font-semibold text-white"
        >
          <Plus className="size-4" />
          New
        </Link>
      </div>

      {active.length === 0 ? (
        <p className="text-panic-muted">No active deadlines. The dashboard is lying to itself.</p>
      ) : (
        <div className="space-y-3">
          {active.map((t) => (
            <TaskCard key={t.id} task={t} settings={settings} now={now} />
          ))}
        </div>
      )}
    </div>
  )
}
