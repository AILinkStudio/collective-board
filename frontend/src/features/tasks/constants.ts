export const TASK_STATUSES = [
  'Todo',
  'In Progress',
  'In Review',
  'Done',
] as const

export const TEAM_MEMBERS = [
  'Usman',
  'Minh',
  'Bangkit',
  'Faid',
  'Pratik',
] as const

export const TASK_ASSIGNEES = TEAM_MEMBERS

export const TASK_TITLE_MAX_LENGTH = 200
export const TASK_DESCRIPTION_MAX_LENGTH = 2000

export type TaskStatus = (typeof TASK_STATUSES)[number]
export type TeamMember = (typeof TEAM_MEMBERS)[number]
