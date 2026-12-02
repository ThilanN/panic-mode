import { Link } from 'react-router-dom'
import { Countdown } from '../countdown/Countdown'
import { PanicBadge } from '../panic/PanicBadge'
import { getPanicLevel } from '../../services/panicEngine'
import type { AppSettings, Task } from '../../types'
import { formatDeadline } from '../../utils/countdown'

export function TaskCard({
  task,
  settings,
  now,
}: {
  task: Task
  settings: AppSettings
  now: number
}) {
  const level = getPanicLevel(task, settings.thresholds, now)

  return (
    <Link
      to={`/deadlines/${task.id}`}
      className="block rounded-lg border border-panic-border bg-panic-surface p-4 transition hover:border-zinc-600"
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-zinc-100">{task.title}</h3>
        <PanicBadge level={level} />
      </div>
      <Countdown deadlineAt={task.deadlineAt} now={now} completed={task.completed} />
      <p className="mt-2 text-xs text-panic-muted">{formatDeadline(task.deadlineAt)}</p>
    </Link>
  )
}
