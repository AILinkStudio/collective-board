from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlmodel import Session

from app.config import get_settings
from app.database import get_session
from app.routers import tasks

settings = get_settings()

app = FastAPI(
    title="CollectiveBoard API",
    version="0.1.0",
    description="Task board REST API (FastAPI + SQLModel + PostgreSQL).",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(tasks.router)


@app.get("/api/health", tags=["meta"])
def health(session: Session = Depends(get_session)):
    """Liveness + DB connectivity check (useful for deployment)."""
    session.exec(text("SELECT 1"))
    return {"status": "ok"}
