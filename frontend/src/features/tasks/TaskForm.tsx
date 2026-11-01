import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Textarea } from '../../components/ui/Textarea'
import {
  TEAM_MEMBERS,
  TASK_DESCRIPTION_MAX_LENGTH,
  TASK_STATUSES,
  TASK_TITLE_MAX_LENGTH,
} from './constants'
import { useTaskForm } from './useTaskForm'
import type {
  CreateTaskPayload,
  TaskFormValues,
  UpdateTaskPayload,
} from './types'

interface CreateTaskFormProps {
  mode: 'create'
  onSubmit: (payload: CreateTaskPayload) => Promise<void>
  onCancel: () => void
}

interface EditTaskFormProps {
  mode: 'edit'
  initialValues: TaskFormValues
  onSubmit: (payload: UpdateTaskPayload) => Promise<void>
  onCancel: () => void
}

export type TaskFormProps = CreateTaskFormProps | EditTaskFormProps

function getOptionValue<const T extends readonly string[]>(
  options: T,
  value: string,
): T[number] {
  const option = options.find((candidate) => candidate === value)
  if (!option) {
    throw new Error(`Unexpected select option: ${value}`)
  }
  return option
}

export function TaskForm(props: TaskFormProps) {
  const form = useTaskForm(props)
  const isEdit = props.mode === 'edit'

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit}
      className="space-y-4"
    >
      {form.submitError && (
        <p role="alert" className="text-sm text-red-700">
          {form.submitError}
        </p>
      )}
      <Input
        id="task-title"
        label="Title"
        required
        readOnly={isEdit}
        autoFocus={!isEdit}
        value={form.values.title}
        error={form.errors.title}
        onChange={(event) => form.handleChange('title', event.currentTarget.value)}
      />
      <Textarea
        id="task-description"
        label="Description"
        autoFocus={isEdit}
        value={form.values.description}
        error={form.errors.description}
        onChange={(event) =>
          form.handleChange('description', event.currentTarget.value)
        }
      />
      <Select
        id="task-assignee"
        label="Assignee"
        options={TEAM_MEMBERS}
        value={form.values.assignee}
        onChange={(event) =>
          form.handleChange(
            'assignee',
            getOptionValue(TEAM_MEMBERS, event.currentTarget.value),
          )
        }
      />
      <Select
        id="task-status"
        label="Status"
        options={TASK_STATUSES}
        value={form.values.status}
        onChange={(event) =>
          form.handleChange(
            'status',
            getOptionValue(TASK_STATUSES, event.currentTarget.value),
          )
        }
      />
      <div className="flex justify-end gap-2">
        <Button
          type="button"
          variant="secondary"
          disabled={form.isSubmitting}
          onClick={props.onCancel}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={form.isSubmitting}>
          {isEdit ? 'Save Changes' : 'Add Task'}
        </Button>
      </div>
    </form>
  )
}
