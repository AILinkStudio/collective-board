import type { TaskStatus, TeamMember } from './constants'

export interface Task {
  id: string
  title: string
  description?: string
  assignee: TeamMember
  status: TaskStatus
  created_at: string
  updated_at: string
}

export type CreateTaskPayload = Pick<
  Task,
  'title' | 'assignee' | 'status'
> & {
  description: string | null
}

export type UpdateTaskPayload = Partial<
  Pick<Task, 'description' | 'assignee' | 'status'>
>

export interface TaskFormValues {
  title: string
  description: string
  assignee: TeamMember
  status: TaskStatus
}

export type TaskFormErrors = Partial<Record<'title' | 'description', string>>
