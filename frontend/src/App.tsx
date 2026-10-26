import { AddTaskButton } from './features/tasks/AddTaskButton'
import { TaskList } from './features/tasks/TaskList'
import { useTasks } from './features/tasks/useTasks'

function App() {
  const { tasks, isLoading, loadError, addTask } = useTasks()

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Task Board</h1>
            <p className="mt-1 text-sm text-slate-600">
              Plan and track your team&apos;s work.
            </p>
          </div>
          <AddTaskButton onCreate={addTask} />
        </header>

        {isLoading && (
          <p role="status" className="mb-4 text-sm text-slate-600">
            Loading tasks…
          </p>
        )}
        {loadError && (
          <p role="alert" className="mb-4 text-sm text-red-700">
            {loadError}
          </p>
        )}
        <TaskList tasks={tasks} />
      </div>
    </main>
  )
}

export default App
