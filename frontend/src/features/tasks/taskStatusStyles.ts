import type { TaskStatus } from './constants'

export const TASK_STATUS_STYLES: Record<
  TaskStatus,
  { column: string; marker: string; badge: string }
> = {
  Todo: {
    column: 'bg-slate-100',
    marker: 'bg-slate-400',
    badge: 'bg-slate-200 text-slate-700',
  },
  'In Progress': {
    column: 'bg-amber-50',
    marker: 'bg-amber-500 shadow-sm shadow-amber-500/50',
    badge: 'bg-amber-100 text-amber-800',
  },
  'In Review': {
    column: 'bg-violet-50',
    marker: 'bg-violet-600 shadow-sm shadow-violet-600/50',
    badge: 'bg-violet-100 text-violet-800',
  },
  Done: {
    column: 'bg-emerald-50',
    marker: 'bg-emerald-600 shadow-sm shadow-emerald-600/50',
    badge: 'bg-emerald-100 text-emerald-800',
  },
}
