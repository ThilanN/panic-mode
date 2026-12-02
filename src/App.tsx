import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import { Layout } from './components/layout/Layout'
import { useNow } from './hooks/useNow'
import { usePanicNotifications } from './hooks/usePanicNotifications'
import { Dashboard } from './pages/Dashboard'
import { Deadlines } from './pages/Deadlines'
import { Completed } from './pages/Completed'
import { Settings } from './pages/Settings'
import { TaskNew } from './pages/TaskNew'
import { TaskEdit } from './pages/TaskEdit'
import { TaskDetail } from './pages/TaskDetail'

function TaskAliasRedirect() {
  const { id } = useParams()
  return <Navigate to={id ? `/deadlines/${id}` : '/deadlines'} replace />
}

function TaskEditAliasRedirect() {
  const { id } = useParams()
  return <Navigate to={id ? `/deadlines/${id}/edit` : '/deadlines'} replace />
}

function AppShell() {
  const { tasks, settings } = useApp()
  const now = useNow()
  usePanicNotifications(tasks, settings, now)

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="deadlines" element={<Deadlines />} />
        <Route path="deadlines/new" element={<TaskNew />} />
        <Route path="deadlines/:id" element={<TaskDetail />} />
        <Route path="deadlines/:id/edit" element={<TaskEdit />} />
        <Route path="completed" element={<Completed />} />
        <Route path="settings" element={<Settings />} />
        <Route path="tasks/new" element={<Navigate to="/deadlines/new" replace />} />
        <Route path="tasks/:id" element={<TaskAliasRedirect />} />
        <Route path="tasks/:id/edit" element={<TaskEditAliasRedirect />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AppProvider>
  )
}
