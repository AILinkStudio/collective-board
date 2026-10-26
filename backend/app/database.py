from collections.abc import Iterator

from sqlmodel import Session, create_engine

from app.config import get_settings

settings = get_settings()

# pool_pre_ping: transparently recover from dropped DB connections.
engine = create_engine(
    settings.database_url, echo=settings.sql_echo, pool_pre_ping=True
)


def get_session() -> Iterator[Session]:
    """FastAPI dependency: one DB session per request."""
    with Session(engine) as session:
        yield session
