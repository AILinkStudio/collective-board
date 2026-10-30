import { useCallback, useRef, useState, type FormEvent } from 'react'
import { TEAM_MEMBERS, TASK_STATUSES } from './constants'
import { toCreatePayload, toUpdatePayload, validateTaskForm } from './schema'
import type {
  CreateTaskPayload,
  TaskFormErrors,
  TaskFormValues,
  UpdateTaskPayload,
} from './types'

interface TaskFormResult {
  values: TaskFormValues
  errors: TaskFormErrors
  isSubmitting: boolean
  submitError: string | null
  handleChange: <K extends keyof TaskFormValues>(
    field: K,
    value: TaskFormValues[K],
  ) => void
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>
  reset: () => void
}

interface CreateTaskFormOptions {
  mode: 'create'
  initialValues?: TaskFormValues
  onSubmit: (payload: CreateTaskPayload) => Promise<void>
}

interface EditTaskFormOptions {
  mode: 'edit'
  initialValues?: TaskFormValues
  onSubmit: (payload: UpdateTaskPayload) => Promise<void>
}

type TaskFormOptions = CreateTaskFormOptions | EditTaskFormOptions

function isTextField(
  field: keyof TaskFormValues,
): field is 'title' | 'description' {
  return field === 'title' || field === 'description'
}

function getDefaultValues(): TaskFormValues {
  return {
    title: '',
    description: '',
    assignee: TEAM_MEMBERS[0],
    status: TASK_STATUSES[0],
  }
}

export function useTaskForm(options: CreateTaskFormOptions): TaskFormResult
export function useTaskForm(options: EditTaskFormOptions): TaskFormResult
export function useTaskForm(options: TaskFormOptions): TaskFormResult
export function useTaskForm(options: TaskFormOptions): TaskFormResult {
  const [initialValues] = useState(
    () => options.initialValues ?? getDefaultValues(),
  )
  const [values, setValues] = useState<TaskFormValues>(initialValues)
  const [errors, setErrors] = useState<TaskFormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const isSubmittingRef = useRef(false)

  const reset = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setSubmitError(null)
  }, [initialValues])

  const handleChange: TaskFormResult['handleChange'] = useCallback(
    (field, value) => {
      setValues((currentValues) => ({
        ...currentValues,
        [field]: value,
      }))

      if (isTextField(field)) {
        setErrors((currentErrors) => {
          if (!currentErrors[field]) {
            return currentErrors
          }

          const nextErrors = { ...currentErrors }
          delete nextErrors[field]
          return nextErrors
        })
      }
    },
    [],
  )

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      if (isSubmittingRef.current) {
        return
      }

      const nextErrors = validateTaskForm(values)
      setErrors(nextErrors)
      if (Object.keys(nextErrors).length > 0) {
        return
      }

      isSubmittingRef.current = true
      setIsSubmitting(true)
      try {
        if (options.mode === 'create') {
          await options.onSubmit(toCreatePayload(values))
        } else {
          await options.onSubmit(toUpdatePayload(values))
        }
        setSubmitError(null)
        reset()
      } catch (error: unknown) {
        setSubmitError(
          error instanceof Error
            ? error.message
            : 'Failed to save task. Please try again.',
        )
      } finally {
        isSubmittingRef.current = false
        setIsSubmitting(false)
      }
    },
    [options, reset, values],
  )

  return {
    values,
    errors,
    isSubmitting,
    submitError,
    handleChange,
    handleSubmit,
    reset,
  }
}
