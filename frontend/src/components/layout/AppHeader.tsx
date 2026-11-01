import { AddTaskButton } from '../../features/tasks/AddTaskButton'
import type { CreateTaskPayload } from '../../features/tasks/types'

interface AppHeaderProps {
  onCreate: (payload: CreateTaskPayload) => Promise<void>
}

export function AppHeader({ onCreate }: AppHeaderProps) {
  return (
    <header className="mb-8">
      <nav
        aria-label="Main"
        className="flex min-w-0 items-center justify-between gap-4 border-b border-slate-200 pb-4"
      >
        <span className="min-w-0 truncate text-lg font-bold tracking-tight text-slate-900">
          CollectiveBoard
        </span>
        <div className="shrink-0">
          <AddTaskButton onCreate={onCreate} />
        </div>
      </nav>
    </header>
  )
}
