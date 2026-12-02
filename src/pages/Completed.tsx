import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { formatDeadline } from '../utils/countdown'

export function Completed() {
  const { tasks } = useApp()
  const done = [...tasks.filter((t) => t.completed)].sort(
    (a, b) => (b.completedAt ?? 0) - (a.completedAt ?? 0),
  )

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Completed</h1>
        <p className="text-sm text-panic-muted">Evidence that you can, occasionally, function.</p>
      </div>

      {done.length === 0 ? (
        <p className="text-panic-muted">Nothing finished yet. The bar is on the floor and you&apos;re still limboing.</p>
      ) : (
        <ul className="space-y-3">
          {done.map((t) => (
            <li key={t.id} className="rounded-lg border border-panic-border bg-panic-surface p-4">
              <Link to={`/deadlines/${t.id}`} className="font-semibold text-emerald-300 hover:underline">
                {t.title}
              </Link>
              <p className="mt-1 text-xs text-panic-muted">
                Due {formatDeadline(t.deadlineAt)}
                {t.completedAt ? ` · finished ${formatDeadline(t.completedAt)}` : ''}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
