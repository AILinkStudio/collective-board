import { useCallback, useEffect, useState } from 'react'
import { createTask, deleteTask, fetchTasks, updateTask } from './api'
import type {
  CreateTaskPayload,
  Task,
  UpdateTaskPayload,
} from './types'

interface UseTasksResult {
  tasks: Task[]
  isLoading: boolean
  loadError: string | null
  addTask: (payload: CreateTaskPayload) => Promise<void>
  editTask: (id: string, payload: UpdateTaskPayload) => Promise<void>
  deleteTask: (id: string) => Promise<void>
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : 'Failed to load tasks. Please try again.'
}

export function useTasks(): UseTasksResult {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)

  useEffect(() => {
    let isActive = true

    async function loadTasks() {
      try {
        const initialTasks = await fetchTasks()
        if (isActive) {
          setTasks(initialTasks)
          setLoadError(null)
        }
      } catch (error: unknown) {
        if (isActive) {
          setLoadError(getErrorMessage(error))
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    void loadTasks()

    return () => {
      isActive = false
    }
  }, [])

  const addTask = useCallback(async (payload: CreateTaskPayload) => {
    const createdTask = await createTask(payload)
    setTasks((currentTasks) => [...currentTasks, createdTask])
  }, [])

  const editTask = useCallback(
    async (id: string, payload: UpdateTaskPayload) => {
      const updatedTask = await updateTask(id, payload)
      setTasks((currentTasks) =>
        currentTasks.map((task) => (task.id === id ? updatedTask : task)),
      )
    },
    [],
  )

  const removeTask = useCallback(async (id: string) => {
    await deleteTask(id)
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
  }, [])

  return {
    tasks,
    isLoading,
    loadError,
    addTask,
    editTask,
    deleteTask: removeTask,
  }
}
