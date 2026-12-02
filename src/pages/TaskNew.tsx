import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { emptyForm, TaskForm, type TaskFormValues } from '../components/tasks/TaskForm'
import { fromDatetimeLocalValue } from '../utils/countdown'

export function TaskNew() {
  const { addTask } = useApp()
  const navigate = useNavigate()

  const handleSubmit = (values: TaskFormValues) => {
    addTask({
      title: values.title.trim(),
      description: values.description.trim() || undefined,
      deadlineAt: fromDatetimeLocalValue(values.datetime),
      importance: values.importance,
      consequences: values.consequences.trim(),
      progress: values.progress.trim() || undefined,
    })
    navigate('/deadlines')
  }

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="mb-6 text-2xl font-bold">New deadline</h1>
      <TaskForm initial={emptyForm()} submitLabel="Create deadline" onSubmit={handleSubmit} onCancel={() => navigate(-1)} />
    </div>
  )
}
