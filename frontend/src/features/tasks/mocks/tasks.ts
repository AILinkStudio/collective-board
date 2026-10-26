import type { Task } from '../types'

export const MOCK_TASKS = [
  {
    id: 'task-1',
    title: 'Set up project structure',
    description: 'Create the initial feature folders and shared conventions.',
    assignee: 'Usman',
    status: 'Done',
    created_at: '2026-10-20T09:00:00Z',
    updated_at: '2026-10-21T14:30:00Z',
  },
  {
    id: 'task-2',
    title: 'Build task board layout',
    description: 'Implement columns for each task status.',
    assignee: 'Minh',
    status: 'In Progress',
    created_at: '2026-10-22T10:00:00Z',
    updated_at: '2026-10-25T11:15:00Z',
  },
  {
    id: 'task-3',
    title: 'Add task filtering',
    assignee: 'Bangkit',
    status: 'In Review',
    created_at: '2026-10-23T08:45:00Z',
    updated_at: '2026-10-25T10:00:00Z',
  },
  {
    id: 'task-4',
    title: 'Write task form validation',
    assignee: 'Faid',
    status: 'Todo',
    created_at: '2026-10-24T13:20:00Z',
    updated_at: '2026-10-24T13:20:00Z',
  },
  {
    id: 'task-5',
    title: 'Document keyboard shortcuts',
    assignee: 'Pratik',
    status: 'Todo',
    created_at: '2026-10-25T10:00:00Z',
    updated_at: '2026-10-25T10:00:00Z',
  },
] satisfies Task[]
