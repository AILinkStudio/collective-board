import type {
  CreateTaskPayload,
  TaskFormErrors,
  TaskFormValues,
  UpdateTaskPayload,
} from './types'

export function validateTaskForm(values: TaskFormValues): TaskFormErrors {
  if (!values.title.trim()) {
    return { title: 'Title is required' }
  }

  return {}
}

export function toCreatePayload(values: TaskFormValues): CreateTaskPayload {
  const title = values.title.trim()
  const description = values.description.trim()

  return {
    title,
    assignee: values.assignee,
    status: values.status,
    ...(description ? { description } : {}),
  }
}

export function toUpdatePayload(values: TaskFormValues): UpdateTaskPayload {
  // TODO: confirm with Issue #6
  return {
    description: values.description.trim(),
    assignee: values.assignee,
    status: values.status,
  }
}
