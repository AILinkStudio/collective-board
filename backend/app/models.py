import uuid
from datetime import datetime, timezone
from enum import Enum
from typing import Optional

from pydantic import field_validator, model_validator
from sqlalchemy import Column, DateTime, String, Text, func
from sqlalchemy import Enum as SAEnum
from sqlmodel import Field, SQLModel

from app.enums import Assignee, TaskStatus

TITLE_MAX = 200
DESCRIPTION_MAX = 2000


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


def _enum_column(enum_cls: type[Enum], name: str, length: int, **kwargs) -> Column:
    """VARCHAR + CHECK constraint storing the *values* ("In Progress"),
    not the Python member names, so DB content matches the API contract."""
    return Column(
        SAEnum(
            enum_cls,
            name=name,
            native_enum=False,  # VARCHAR instead of a PG ENUM type: easier to evolve
            create_constraint=True,
            length=length,
            values_callable=lambda e: [m.value for m in e],
        ),
        nullable=False,
        **kwargs,
    )


# --------------------------------------------------------------------------- #
# Database table
# --------------------------------------------------------------------------- #
class Task(SQLModel, table=True):
    __tablename__ = "tasks"

    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    title: str = Field(sa_column=Column(String(TITLE_MAX), nullable=False))
    description: Optional[str] = Field(
        default=None, sa_column=Column(Text, nullable=True)
    )
    assignee: Assignee = Field(sa_column=_enum_column(Assignee, "ck_tasks_assignee", 20))
    status: TaskStatus = Field(
        default=TaskStatus.TODO,
        sa_column=_enum_column(
            TaskStatus, "ck_tasks_status", 20, server_default=TaskStatus.TODO.value
        ),
    )
    created_at: datetime = Field(
        default_factory=utcnow,
        sa_column=Column(
            DateTime(timezone=True), nullable=False, server_default=func.now()
        ),
    )
    updated_at: datetime = Field(
        default_factory=utcnow,
        sa_column=Column(
            DateTime(timezone=True), nullable=False, server_default=func.now()
        ),
    )


# --------------------------------------------------------------------------- #
# API schemas (the contract)
# --------------------------------------------------------------------------- #
# minh code: strip whitespace, title cannot be empty
def _clean_title(v: str) -> str:
    v = v.strip()
    if not v:
        raise ValueError("title must not be blank")
    return v


# minh code: blank strings convert to None so they get saved as NULL in postgres
def _clean_description(v: Optional[str]) -> Optional[str]:
    if v is None:
        return None
    v = v.strip()
    return v or None  # blank description is stored as NULL


class TaskCreate(SQLModel):
    # minh code: forbid unknown fields to stop clients from injecting id or created_at
    model_config = {"extra": "forbid"}

    title: str = Field(min_length=1, max_length=TITLE_MAX)
    description: Optional[str] = Field(default=None, max_length=DESCRIPTION_MAX)
    assignee: Assignee
    status: TaskStatus = TaskStatus.TODO

    _v_title = field_validator("title")(_clean_title)
    _v_description = field_validator("description")(_clean_description)


class TaskUpdate(SQLModel):
    """PATCH body: send only the fields that change."""

    # minh code: extra fields forbidden here as well
    model_config = {"extra": "forbid"}

    title: Optional[str] = Field(default=None, min_length=1, max_length=TITLE_MAX)
    description: Optional[str] = Field(default=None, max_length=DESCRIPTION_MAX)
    assignee: Optional[Assignee] = None
    status: Optional[TaskStatus] = None

    _v_title = field_validator("title")(
        lambda v: v if v is None else _clean_title(v)
    )
    _v_description = field_validator("description")(_clean_description)

    @model_validator(mode="after")
    def _no_null_for_required_fields(self):
        # minh code: only description accepts null (to clear it); title, assignee, status cannot be null
        for name in ("title", "assignee", "status"):
            if name in self.model_fields_set and getattr(self, name) is None:
                raise ValueError(f"{name} cannot be null")
        return self


class TaskRead(SQLModel):
    id: uuid.UUID
    title: str
    description: Optional[str]
    assignee: Assignee
    status: TaskStatus
    created_at: datetime
    updated_at: datetime
