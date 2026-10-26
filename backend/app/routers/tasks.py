import uuid
from typing import Annotated, Optional

from fastapi import APIRouter, Depends, HTTPException, Query, Response, status
from sqlmodel import Session, select

from app.database import get_session
from app.enums import Assignee, TaskStatus
from app.models import Task, TaskCreate, TaskRead, TaskUpdate, utcnow

router = APIRouter(prefix="/api/tasks", tags=["tasks"])

SessionDep = Annotated[Session, Depends(get_session)]


# minh code: helper to fetch task by id, throws 404 right away if missing
def _get_task_or_404(session: Session, task_id: uuid.UUID) -> Task:
    task = session.get(Task, task_id)
    if task is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Task {task_id} not found",
        )
    return task


# minh code: fetch tasks ordered oldest first to match kanban board flow
@router.get("", response_model=list[TaskRead])
def list_tasks(
    session: SessionDep,
    status_filter: Annotated[Optional[TaskStatus], Query(alias="status")] = None,
    assignee: Optional[Assignee] = None,
):
    """Return all tasks (oldest first). Optional filters: ?status=&assignee="""
    stmt = select(Task).order_by(Task.created_at, Task.id)
    if status_filter is not None:
        stmt = stmt.where(Task.status == status_filter)
    if assignee is not None:
        stmt = stmt.where(Task.assignee == assignee)
    return session.exec(stmt).all()


# minh code: create task and sync created_at & updated_at to the exact same utc timestamp
@router.post("", response_model=TaskRead, status_code=status.HTTP_201_CREATED)
def create_task(payload: TaskCreate, session: SessionDep):
    now = utcnow()  # same instant for both so created_at == updated_at on creation
    task = Task(**payload.model_dump(), created_at=now, updated_at=now)
    session.add(task)
    session.commit()
    session.refresh(task)
    return task


# minh code: patch update with exclude_unset=True so we only touch fields sent by the client
@router.patch("/{task_id}", response_model=TaskRead)
def update_task(task_id: uuid.UUID, payload: TaskUpdate, session: SessionDep):
    task = _get_task_or_404(session, task_id)
    changes = payload.model_dump(exclude_unset=True)
    if changes:
        for field, value in changes.items():
            setattr(task, field, value)
        task.updated_at = utcnow()
        session.add(task)
        session.commit()
        session.refresh(task)
    return task


# minh code: delete task and return clean 204 no content without body
@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(task_id: uuid.UUID, session: SessionDep):
    task = _get_task_or_404(session, task_id)
    session.delete(task)
    session.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
