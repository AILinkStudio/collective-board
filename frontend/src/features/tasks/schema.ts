import type {
  CreateTaskPayload,
  TaskFormErrors,
  TaskFormValues,
  UpdateTaskPayload,
} from './types'
import {
  TASK_DESCRIPTION_MAX_LENGTH,
  TASK_TITLE_MAX_LENGTH,
} from './constants'

export function validateTaskForm(values: TaskFormValues): TaskFormErrors {
  const errors: TaskFormErrors = {}
  const title = values.title.trim()
  const description = values.description.trim()

  if (!title) {
    errors.title = 'Title is required'
  } else if (title.length > TASK_TITLE_MAX_LENGTH) {
    errors.title = `Title must be ${TASK_TITLE_MAX_LENGTH} characters or fewer`
  }

  if (description.length > TASK_DESCRIPTION_MAX_LENGTH) {
    errors.description = `Description must be ${TASK_DESCRIPTION_MAX_LENGTH} characters or fewer`
  }

  return errors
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
