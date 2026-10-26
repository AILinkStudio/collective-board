import { useRef } from 'react'
import { Modal } from '../../components/ui/Modal'
import { TaskForm } from './TaskForm'
import type {
  CreateTaskPayload,
  TaskFormValues,
  UpdateTaskPayload,
} from './types'

interface CreateTaskFormModalProps {
  mode: 'create'
  isOpen: boolean
  onSubmit: (payload: CreateTaskPayload) => Promise<void>
  onClose: () => void
}

interface EditTaskFormModalProps {
  mode: 'edit'
  isOpen: boolean
  initialValues: TaskFormValues
  onSubmit: (payload: UpdateTaskPayload) => Promise<void>
  onClose: () => void
}

export type TaskFormModalProps =
  | CreateTaskFormModalProps
  | EditTaskFormModalProps

export function TaskFormModal(props: TaskFormModalProps) {
  const isSubmittingRef = useRef(false)

  function handleClose() {
    if (!isSubmittingRef.current) {
      props.onClose()
    }
  }

  async function handleCreateSubmit(payload: CreateTaskPayload) {
    isSubmittingRef.current = true
    try {
      if (props.mode !== 'create') {
        throw new Error('Create form received edit props')
      }
      await props.onSubmit(payload)
      isSubmittingRef.current = false
      props.onClose()
    } catch (error: unknown) {
      isSubmittingRef.current = false
      throw error
    }
  }

  async function handleEditSubmit(payload: UpdateTaskPayload) {
    isSubmittingRef.current = true
    try {
      if (props.mode !== 'edit') {
        throw new Error('Edit form received create props')
      }
      await props.onSubmit(payload)
      isSubmittingRef.current = false
      props.onClose()
    } catch (error: unknown) {
      isSubmittingRef.current = false
      throw error
    }
  }

  return (
    <Modal
      open={props.isOpen}
      title={props.mode === 'create' ? 'Add Task' : 'Edit Task'}
      onClose={handleClose}
    >
      {props.isOpen &&
        (props.mode === 'create' ? (
          <TaskForm
            mode="create"
            onSubmit={handleCreateSubmit}
            onCancel={handleClose}
          />
        ) : (
          <TaskForm
            mode="edit"
            initialValues={props.initialValues}
            onSubmit={handleEditSubmit}
            onCancel={handleClose}
          />
        ))}
    </Modal>
  )
}
