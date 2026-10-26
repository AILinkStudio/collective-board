export const TASK_STATUSES = [
  'Todo',
  'In Progress',
  'In Review',
  'Done',
] as const

export const TASK_ASSIGNEES = [
  'Usman',
  'Minh',
  'Bangkit',
  'Faid',
  'Pratik',
] as const

export type TaskStatus = (typeof TASK_STATUSES)[number]
export type TeamMember = (typeof TASK_ASSIGNEES)[number]
