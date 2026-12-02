import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { AppSettings, Task } from '../types'
import { createTaskId, loadSettings, loadTasks, saveSettings, saveTasks } from '../services/storage'

interface AppContextValue {
  tasks: Task[]
  settings: AppSettings
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'completed' | 'completedAt'>) => void
  updateTask: (id: string, patch: Partial<Task>) => void
  completeTask: (id: string) => void
  deleteTask: (id: string) => void
  updateSettings: (patch: Partial<AppSettings>) => void
  storageError: boolean
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks())
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings())
  const [storageError, setStorageError] = useState(false)

  const addTask = useCallback(
    (input: Omit<Task, 'id' | 'createdAt' | 'completed' | 'completedAt'>) => {
      const task: Task = {
        ...input,
        id: createTaskId(),
        createdAt: Date.now(),
        completed: false,
      }
      setTasks((prev) => {
        const next = [...prev, task]
        if (!saveTasks(next)) setStorageError(true)
        return next
      })
    },
    [],
  )

  const updateTask = useCallback((id: string, patch: Partial<Task>) => {
    setTasks((prev) => {
      const next = prev.map((t) => (t.id === id ? { ...t, ...patch } : t))
      if (!saveTasks(next)) setStorageError(true)
      return next
    })
  }, [])

  const completeTask = useCallback((id: string) => {
    setTasks((prev) => {
      const next = prev.map((t) =>
        t.id === id ? { ...t, completed: true, completedAt: Date.now() } : t,
      )
      if (!saveTasks(next)) setStorageError(true)
      return next
    })
  }, [])

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => {
      const next = prev.filter((t) => t.id !== id)
      if (!saveTasks(next)) setStorageError(true)
      return next
    })
  }, [])

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch, thresholds: { ...prev.thresholds, ...patch.thresholds } }
      if (!saveSettings(next)) setStorageError(true)
      return next
    })
  }, [])

  const value = useMemo(
    () => ({
      tasks,
      settings,
      addTask,
      updateTask,
      completeTask,
      deleteTask,
      updateSettings,
      storageError,
    }),
    [tasks, settings, addTask, updateTask, completeTask, deleteTask, updateSettings, storageError],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
