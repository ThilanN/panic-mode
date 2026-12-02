import { useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { formFromTask, TaskForm, type TaskFormValues } from '../components/tasks/TaskForm'
import { fromDatetimeLocalValue } from '../utils/countdown'

export function TaskEdit() {
  const { id } = useParams()
  const { tasks, updateTask } = useApp()
  const navigate = useNavigate()
  const task = tasks.find((t) => t.id === id)

  if (!task) {
    return <p className="text-panic-muted">Task not found.</p>
  }

  const handleSubmit = (values: TaskFormValues) => {
    updateTask(task.id, {
      title: values.title.trim(),
      description: values.description.trim() || undefined,
      deadlineAt: fromDatetimeLocalValue(values.datetime),
      importance: values.importance,
      consequences: values.consequences.trim(),
      progress: values.progress.trim() || undefined,
    })
    navigate(`/deadlines/${task.id}`)
  }

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="mb-6 text-2xl font-bold">Edit deadline</h1>
      <TaskForm
        initial={formFromTask(task)}
        submitLabel="Save changes"
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/deadlines/${task.id}`)}
      />
    </div>
  )
}
