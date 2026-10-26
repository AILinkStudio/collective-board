import { useEffect, useRef, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { TaskFormModal } from './TaskFormModal'
import type { CreateTaskPayload } from './types'

interface AddTaskButtonProps {
  onCreate: (payload: CreateTaskPayload) => Promise<void>
}

export function AddTaskButton({ onCreate }: AddTaskButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const addButtonRef = useRef<HTMLButtonElement>(null)
  const wasOpenRef = useRef(false)

  useEffect(() => {
    if (!isOpen && wasOpenRef.current) {
      addButtonRef.current?.focus()
    }
    wasOpenRef.current = isOpen
  }, [isOpen])

  return (
    <>
      <Button
        ref={addButtonRef}
        type="button"
        onClick={() => setIsOpen(true)}
      >
        Add Task
      </Button>
      <TaskFormModal
        mode="create"
        isOpen={isOpen}
        onSubmit={onCreate}
        onClose={() => setIsOpen(false)}
      />
    </>
  )
}
