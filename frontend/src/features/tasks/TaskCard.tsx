import { Button } from '../../components/ui/Button'
import { Avatar } from '../../components/ui/Avatar'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { TASK_STATUS_STYLES } from './taskStatusStyles'
import type { Task } from './types'

interface TaskCardProps {
  task: Task
  onEdit?: (task: Task) => void
  onDelete?: (task: Task) => void
}

export function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
  return (
    <article className="group relative flex min-w-0 flex-col gap-3 rounded-xl bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <h3
          title={task.title}
          className={`min-w-0 break-words text-base font-semibold leading-snug line-clamp-2 text-slate-900 transition-colors group-hover:text-indigo-700 ${task.status === 'Done' ? 'text-slate-500 line-through decoration-slate-400/50' : ''}`}
        >
          {task.title}
        </h3>
        {(onEdit || onDelete) && (
          <div className="flex shrink-0 gap-1">
            {onEdit && (
              <Button
                type="button"
                variant="secondary"
                className="h-7 w-7 rounded-full p-0 text-[10px] transition-opacity lg:opacity-0 lg:group-hover:opacity-100 focus-visible:opacity-100"
                aria-label={`Edit ${task.title}`}
                onClick={() => onEdit(task)}
              >
                Edit
              </Button>
            )}
            {onDelete && (
              <Button
                type="button"
                variant="danger"
                className="h-7 shrink-0 rounded-full px-2 text-[10px] transition-opacity lg:opacity-0 lg:group-hover:opacity-100 focus-visible:opacity-100"
                aria-label={`Delete ${task.title}`}
                onClick={() => onDelete(task)}
              >
                Delete
              </Button>
            )}
          </div>
        )}
      </div>
      {task.description && (
        <p className="line-clamp-3 break-words whitespace-pre-wrap text-sm leading-relaxed text-slate-600">
          {task.description}
        </p>
      )}
      <div className="mt-auto flex min-w-0 items-center justify-between gap-3 pt-1 text-sm">
        <div className="flex min-w-0 items-center gap-2">
          <Avatar name={task.assignee} />
          <span className="min-w-0 truncate text-sm text-slate-600">
            {task.assignee}
          </span>
        </div>
        <StatusBadge
          className={`shrink-0 ${TASK_STATUS_STYLES[task.status].badge}`}
        >
          {task.status}
        </StatusBadge>
      </div>
    </article>
  )
}
