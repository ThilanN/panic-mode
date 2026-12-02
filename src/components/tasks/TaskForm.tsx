import { useState, type FormEvent } from 'react'
import type { Importance, Task } from '../../types'
import { fromDatetimeLocalValue, toDatetimeLocalValue } from '../../utils/countdown'

export type TaskFormValues = {
  title: string
  description: string
  datetime: string
  importance: Importance
  consequences: string
  progress: string
}

function defaultDatetime(): string {
  const d = new Date(Date.now() + 24 * 60 * 60 * 1000)
  return toDatetimeLocalValue(d.getTime())
}

export function emptyForm(): TaskFormValues {
  return {
    title: '',
    description: '',
    datetime: defaultDatetime(),
    importance: 'medium',
    consequences: '',
    progress: '',
  }
}

export function formFromTask(task: Task): TaskFormValues {
  return {
    title: task.title,
    description: task.description ?? '',
    datetime: toDatetimeLocalValue(task.deadlineAt),
    importance: task.importance,
    consequences: task.consequences,
    progress: task.progress ?? '',
  }
}

export function TaskForm({
  initial,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  initial: TaskFormValues
  submitLabel: string
  onSubmit: (values: TaskFormValues) => void
  onCancel?: () => void
}) {
  const [values, setValues] = useState(initial)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!values.title.trim()) {
      setError('Title is required.')
      return
    }
    if (values.consequences.trim().length < 10) {
      setError('Consequences must be at least 10 characters — be honest about what you risk.')
      return
    }
    if (!values.datetime) {
      setError('Pick a deadline.')
      return
    }
    const deadlineAt = fromDatetimeLocalValue(values.datetime)
    if (Number.isNaN(deadlineAt)) {
      setError('Invalid date.')
      return
    }
    setError(null)
    onSubmit(values)
  }

  const deadlineAt = values.datetime ? fromDatetimeLocalValue(values.datetime) : 0
  const isPast = deadlineAt > 0 && deadlineAt < Date.now()

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <p className="rounded border border-red-900 bg-red-950/50 px-3 py-2 text-sm text-red-200" role="alert">
          {error}
        </p>
      )}
      {isPast && (
        <p className="rounded border border-amber-900/50 bg-amber-950/30 px-3 py-2 text-sm text-amber-200">
          This deadline is already in the past. You&apos;ll land in OVERDUE immediately.
        </p>
      )}

      <label className="block">
        <span className="mb-1 block text-sm text-panic-muted">Task title *</span>
        <input
          className="w-full rounded border border-panic-border bg-panic-surface-2 px-3 py-2 text-zinc-100 outline-none focus:border-red-700"
          value={values.title}
          onChange={(e) => setValues({ ...values, title: e.target.value })}
          required
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-sm text-panic-muted">Description</span>
        <textarea
          className="w-full rounded border border-panic-border bg-panic-surface-2 px-3 py-2 text-zinc-100 outline-none focus:border-red-700"
          rows={2}
          value={values.description}
          onChange={(e) => setValues({ ...values, description: e.target.value })}
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-sm text-panic-muted">Deadline *</span>
        <input
          type="datetime-local"
          className="w-full rounded border border-panic-border bg-panic-surface-2 px-3 py-2 text-zinc-100 outline-none focus:border-red-700"
          value={values.datetime}
          onChange={(e) => setValues({ ...values, datetime: e.target.value })}
          required
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-sm text-panic-muted">Importance *</span>
        <select
          className="w-full rounded border border-panic-border bg-panic-surface-2 px-3 py-2 text-zinc-100"
          value={values.importance}
          onChange={(e) => setValues({ ...values, importance: e.target.value as Importance })}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>

      <label className="block">
        <span className="mb-1 block text-sm text-panic-muted">Consequences if you miss it *</span>
        <textarea
          className="w-full rounded border border-red-900/40 bg-panic-surface-2 px-3 py-2 text-zinc-100 outline-none focus:border-red-600"
          rows={4}
          placeholder="One consequence per line — marks lost, money wasted, trust broken..."
          value={values.consequences}
          onChange={(e) => setValues({ ...values, consequences: e.target.value })}
          required
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-sm text-panic-muted">Current progress (optional)</span>
        <input
          className="w-full rounded border border-panic-border bg-panic-surface-2 px-3 py-2 text-zinc-100"
          value={values.progress}
          onChange={(e) => setValues({ ...values, progress: e.target.value })}
        />
      </label>

      <div className="flex flex-wrap gap-2 pt-2">
        <button
          type="submit"
          className="rounded bg-panic-red px-4 py-2 text-sm font-semibold text-white hover:bg-panic-red-glow"
        >
          {submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded border border-panic-border px-4 py-2 text-sm text-zinc-300 hover:bg-panic-surface-2"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
