import { TASK_STATUSES } from './constants'
import { TaskCard } from './TaskCard'
import type { Task } from './types'

interface TaskListProps {
  tasks: Task[]
  onEdit?: (task: Task) => void
}

export function TaskList({ tasks, onEdit }: TaskListProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {TASK_STATUSES.map((status) => {
        const statusTasks = tasks.filter((task) => task.status === status)

        return (
          <section
            key={status}
            aria-labelledby={`tasks-${status.toLowerCase().replaceAll(' ', '-')}`}
            className="min-h-48 rounded-xl bg-slate-100 p-3"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <h2
                id={`tasks-${status.toLowerCase().replaceAll(' ', '-')}`}
                className="font-semibold text-slate-800"
              >
                {status}
              </h2>
              <span className="text-sm text-slate-500">
                {statusTasks.length}
              </span>
            </div>
            <div className="space-y-3">
              {statusTasks.map((task) => (
                <TaskCard key={task.id} task={task} onEdit={onEdit} />
              ))}
              {statusTasks.length === 0 && (
                <p className="px-1 py-3 text-sm text-slate-500">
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
