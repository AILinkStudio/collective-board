import { useState } from 'react'
import { AppHeader } from './components/layout/AppHeader'
import { Button } from './components/ui/Button'
import { Modal } from './components/ui/Modal'
import { TaskFormModal } from './features/tasks/TaskFormModal'
import { TaskList } from './features/tasks/TaskList'
import { useTasks } from './features/tasks/useTasks'
import type { Task } from './features/tasks/types'

function App() {
  const {
    tasks,
    isLoading,
    loadError,
    addTask,
    editTask,
    deleteTask,
  } = useTasks()
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  function closeEditModal() {
    setEditingTask(null)
  }

  function openDeleteConfirmation(task: Task) {
    setDeleteError(null)
    setTaskToDelete(task)
  }

  function closeDeleteConfirmation() {
    if (!isDeleting) {
      setTaskToDelete(null)
      setDeleteError(null)
    }
  }

  async function confirmDeleteTask() {
    if (!taskToDelete || isDeleting) {
      return
    }

    setIsDeleting(true)
    setDeleteError(null)
    try {
      await deleteTask(taskToDelete.id)
      setTaskToDelete(null)
    } catch (error: unknown) {
      setDeleteError(
        error instanceof Error
          ? error.message
          : 'Failed to delete task. Please try again.',
      )
    } finally {
      setIsDeleting(false)
    }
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
        <TaskList
          tasks={tasks}
          onEdit={setEditingTask}
          onDelete={openDeleteConfirmation}
        />
        <Modal
          open={taskToDelete !== null}
          title="Delete task?"
          onClose={closeDeleteConfirmation}
        >
          <p className="text-sm text-slate-600">
            Are you sure you want to delete{' '}
            <span className="font-semibold text-slate-900">
              {taskToDelete?.title}
            </span>
            ? This action cannot be undone.
          </p>
          {deleteError && (
            <p role="alert" className="mt-3 text-sm text-red-700">
              {deleteError}
            </p>
          )}
          <div className="mt-6 flex justify-end gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={closeDeleteConfirmation}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="danger"
              onClick={() => void confirmDeleteTask()}
              disabled={isDeleting}
            >
              {isDeleting ? 'Deleting…' : 'Delete task'}
            </Button>
          </div>
        </Modal>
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
