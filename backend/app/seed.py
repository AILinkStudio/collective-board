"""Database seed script for local development.

Populates the tasks table with realistic sample tasks for each team member
and status column.

Usage:
    cd backend
    python -m app.seed
    # Or to reset and re-seed:
    python -m app.seed --reset
"""

import sys
from sqlmodel import Session, select

from app.database import engine
from app.enums import Assignee, TaskStatus
from app.models import Task

SAMPLE_TASKS = [
    Task(
        title="Set up project repository and architecture",
        description="Scaffold React frontend and FastAPI backend with PostgreSQL integration.",
        assignee=Assignee.MINH,
        status=TaskStatus.DONE,
    ),
    Task(
        title="Implement database migrations with Alembic",
        description="Define SQLModel Task schema and configure Alembic migration scripts.",
        assignee=Assignee.USMAN,
        status=TaskStatus.DONE,
    ),
    Task(
        title="Implement task CRUD REST API endpoints",
        description="Create GET /api/tasks, POST /api/tasks, PATCH /api/tasks/{id}, DELETE /api/tasks/{id} with validation.",
        assignee=Assignee.FAID,
        status=TaskStatus.IN_REVIEW,
    ),
    Task(
        title="Design Task Board UI and responsive layout",
        description="Build 4-column board (Todo, In Progress, In Review, Done) with Tailwind CSS.",
        assignee=Assignee.BANGKIT,
        status=TaskStatus.IN_PROGRESS,
    ),
    Task(
        title="Connect frontend to backend REST API",
        description="Integrate task fetch, create, update, and delete calls from the frontend.",
        assignee=Assignee.PRATIK,
        status=TaskStatus.TODO,
    ),
]


def seed(reset: bool = False) -> None:
    with Session(engine) as session:
        if reset:
            print("Clearing existing tasks...")
            existing = session.exec(select(Task)).all()
            for task in existing:
                session.delete(task)
            session.commit()
            print(f"Cleared {len(existing)} existing tasks.")

        count = len(session.exec(select(Task)).all())
        if count > 0 and not reset:
            print(f"Database already contains {count} tasks. Use --reset to replace.")
            return

        print("Seeding sample tasks...")
        for task in SAMPLE_TASKS:
            session.add(task)
        session.commit()
        print(f"Successfully seeded {len(SAMPLE_TASKS)} tasks into the database.")


if __name__ == "__main__":
    reset_flag = "--reset" in sys.argv
    seed(reset=reset_flag)
