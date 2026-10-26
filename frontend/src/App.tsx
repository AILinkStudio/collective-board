import { useState } from 'react'
import { AppHeader } from './components/layout/AppHeader'
import { TaskFormModal } from './features/tasks/TaskFormModal'
import { TaskList } from './features/tasks/TaskList'
import { useTasks } from './features/tasks/useTasks'
import type { Task } from './features/tasks/types'

function App() {
  const { tasks, isLoading, loadError, addTask, editTask } = useTasks()
  const [editingTask, setEditingTask] = useState<Task | null>(null)

  function closeEditModal() {
    setEditingTask(null)
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AppHeader onCreate={addTask} />
        <section aria-labelledby="task-board-title" className="mb-8">
          <h1
            id="task-board-title"
            className="text-3xl font-bold tracking-tight"
          >
            Task Board
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Plan and track your team&apos;s work.
          </p>
        </section>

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
        <TaskList tasks={tasks} onEdit={setEditingTask} />
        {editingTask && (
          <TaskFormModal
            mode="edit"
            isOpen
            initialValues={{
              title: editingTask.title,
              description: editingTask.description ?? '',
              assignee: editingTask.assignee,
              status: editingTask.status,
            }}
            onSubmit={(payload) => editTask(editingTask.id, payload)}
            onClose={closeEditModal}
          />
        )}
      </div>
    </main>
  )
}

export default App
