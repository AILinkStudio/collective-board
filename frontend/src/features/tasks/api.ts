// Replace these functions with the REST API from Issue #6; do not change their signatures.
import { MOCK_TASKS } from './mocks/tasks'
import type {
  CreateTaskPayload,
  Task,
  UpdateTaskPayload,
} from './types'

const SIMULATE_FAILURE = false

const tasks: Task[] = MOCK_TASKS.map((task) => ({ ...task }))

function delay(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, 500)
  })
}

function maybeFail(): void {
  if (SIMULATE_FAILURE && Math.random() < 0.5) {
    throw new Error('Network error')
  }
}

export async function createTask(payload: CreateTaskPayload): Promise<Task> {
  await delay()
  maybeFail()

  const now = new Date().toISOString()
  const task: Task = {
    ...payload,
    description: payload.description ?? undefined,
    id: crypto.randomUUID(),
    created_at: now,
    updated_at: now,
  }

  tasks.push(task)
  return { ...task }
}

export async function updateTask(
  id: string,
  payload: UpdateTaskPayload,
): Promise<Task> {
  await delay()
  maybeFail()

  const taskIndex = tasks.findIndex((task) => task.id === id)
  if (taskIndex === -1) {
    throw new Error('Task not found')
  }

  const currentTask = tasks[taskIndex]
  if (!currentTask) {
    throw new Error('Task not found')
  }

  const updatedTask: Task = {
    ...currentTask,
    ...payload,
    updated_at: new Date().toISOString(),
  }

  tasks[taskIndex] = updatedTask
  return { ...updatedTask }
}

export async function deleteTask(id: string): Promise<void> {
  await delay()
  maybeFail()

  const taskIndex = tasks.findIndex((task) => task.id === id)
  if (taskIndex === -1) {
    throw new Error('Task not found')
  }

  tasks.splice(taskIndex, 1)
}

export async function fetchTasks(): Promise<Task[]> {
  return tasks.map((task) => ({ ...task }))
}
