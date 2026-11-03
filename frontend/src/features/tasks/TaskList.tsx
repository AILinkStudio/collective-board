import { TASK_STATUSES } from './constants'
import { TaskCard } from './TaskCard'
import { TASK_STATUS_STYLES } from './taskStatusStyles'
import type { Task } from './types'

interface TaskListProps {
  tasks: Task[]
  onEdit?: (task: Task) => void
  onDelete?: (task: Task) => void
}

export function TaskList({ tasks, onEdit, onDelete }: TaskListProps) {
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {TASK_STATUSES.map((status) => {
        const statusTasks = tasks.filter((task) => task.status === status)
        const statusStyles = TASK_STATUS_STYLES[status]

        return (
          <section
            key={status}
            aria-labelledby={`tasks-${status.toLowerCase().replaceAll(' ', '-')}`}
            className={`flex min-h-[420px] min-w-0 flex-col gap-3 rounded-2xl p-4 shadow-sm ${statusStyles.column}`}
          >
            <div className="flex items-center justify-between gap-2 pb-1">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${statusStyles.marker}`}
                />
                <h2
                  id={`tasks-${status.toLowerCase().replaceAll(' ', '-')}`}
                  className="font-semibold tracking-tight text-slate-900"
                >
                  {status}
                </h2>
              </div>
              <span className="rounded-full bg-white/70 px-2 py-0.5 font-mono text-xs text-slate-600">
                {statusTasks.length}
              </span>
            </div>
            <div className="flex min-h-[360px] min-w-0 flex-col gap-2">
              {statusTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
              {statusTasks.length === 0 && (
                <p className="flex min-h-[120px] min-w-0 items-center justify-center rounded-xl border border-dashed border-slate-300/80 px-3 py-5 text-center text-sm text-slate-500">
                  No tasks yet
                </p>
              )}
            </div>
          </section>
        )
      })}
    </div>
  )
}
