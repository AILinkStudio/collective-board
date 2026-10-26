import type { Task } from './types'
import { Button } from '../../components/ui/Button'

interface TaskCardProps {
  task: Task
  onEdit?: (task: Task) => void
}

export function TaskCard({ task, onEdit }: TaskCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-slate-900">{task.title}</h3>
        {onEdit && (
          <Button
            type="button"
            variant="secondary"
            className="px-2 py-1 text-xs"
            aria-label={`Edit ${task.title}`}
            onClick={() => onEdit(task)}
          >
            Edit
          </Button>
        )}
      </div>
      {task.description && (
        <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">
          {task.description}
        </p>
      )}
      <div className="mt-4 flex items-center justify-between gap-3 text-sm">
        <span className="text-slate-600">{task.assignee}</span>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
          {task.status}
        </span>
      </div>
    </article>
  )
}
