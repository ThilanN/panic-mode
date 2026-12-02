import { Link, useNavigate, useParams } from 'react-router-dom'
import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { useNow } from '../hooks/useNow'
import { getPanicLevel } from '../services/panicEngine'
import { messageForTask } from '../services/messageEngine'
import { Countdown } from '../components/countdown/Countdown'
import { ConsequenceWall } from '../components/panic/ConsequenceWall'
import { PanicBadge } from '../components/panic/PanicBadge'
import { PANIC_STYLES } from '../components/panic/panicStyles'
import { formatDeadline } from '../utils/countdown'

export function TaskDetail() {
  const { id } = useParams()
  const { tasks, settings, completeTask, deleteTask } = useApp()
  const now = useNow()
  const navigate = useNavigate()
  const [confirmDelete, setConfirmDelete] = useState(false)

  const task = tasks.find((t) => t.id === id)
  if (!task) {
    return <p className="text-panic-muted">Task not found.</p>
  }

  const level = getPanicLevel(task, settings.thresholds, now)
  const glow = PANIC_STYLES[level].glow

  const onDelete = () => {
    if (!confirmDelete) {
      setConfirmDelete(true)
      return
    }
    deleteTask(task.id)
    navigate('/deadlines')
  }

  const onComplete = () => {
    completeTask(task.id)
    navigate('/completed')
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Link to="/deadlines" className="text-sm text-panic-muted hover:text-zinc-300">
            ← All deadlines
          </Link>
          <h1 className="mt-2 text-2xl font-bold">{task.title}</h1>
          <p className="text-sm text-panic-muted">{formatDeadline(task.deadlineAt)} · {task.importance} importance</p>
        </div>
        <PanicBadge level={level} large />
      </div>

      <section className={`rounded-xl border border-panic-border bg-panic-surface p-6 ${glow}`}>
        <Countdown deadlineAt={task.deadlineAt} now={now} completed={task.completed} size="hero" />
        {!task.completed && (
          <p className="mt-4 text-sm italic text-zinc-300">{messageForTask(task, settings, now)}</p>
        )}
        {task.completed && (
          <p className="mt-4 text-sm text-emerald-400">Well, look at that. You actually did it.</p>
        )}
      </section>

      {task.description && (
        <p className="text-sm text-zinc-300">{task.description}</p>
      )}

      <ConsequenceWall consequences={task.consequences} />

      {task.progress && (
        <div className="rounded border border-panic-border p-3 text-sm">
          <span className="text-panic-muted">Progress: </span>
          {task.progress}
        </div>
      )}

      {!task.completed && (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onComplete}
            className="rounded bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-600"
          >
            Mark completed
          </button>
          <Link
            to={`/deadlines/${task.id}/edit`}
            className="rounded border border-panic-border px-4 py-2 text-sm text-zinc-200 hover:bg-panic-surface-2"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={onDelete}
            className={`rounded border px-4 py-2 text-sm ${
              confirmDelete
                ? 'border-red-600 bg-red-950 text-red-200'
                : 'border-panic-border text-zinc-400'
            }`}
          >
            {confirmDelete ? 'Confirm delete' : 'Delete'}
          </button>
        </div>
      )}
    </div>
  )
}
